import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PageShell } from "@/components/PageShell";
import { SITE } from "@/lib/site";
import { submitLead } from "@/lib/leads.functions";
import { sendBrowserNotification } from "@/lib/lead-browser-delivery";
import { useEffect, useRef, useState } from "react";
import { trackQuoteEvent } from "@/lib/analytics";
import { useForm, type UseFormRegister, type FieldErrors, type UseFormWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Check, ArrowRight, ArrowLeft, Loader2, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact LS Fencing & Metal Work — Free On-Site Quote" },
      { name: "description", content: "Call 604-758-0014 or request a fast quote for fencing, gates, welding or excavation across the Fraser Valley & Lower Mainland." },
      { property: "og:title", content: "Contact LS Fencing & Metal Work" },
      { property: "og:description", content: "Fast, free on-site quotes across the Fraser Valley." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: SITE.name,
        telephone: SITE.phone,
        email: SITE.email,
        areaServed: "Fraser Valley & Lower Mainland, BC",
      }),
    }],
  }),
  component: Contact,
});

const SERVICE_OPTIONS = [
  "Chain Link Fencing",
  "Cedar Fencing",
  "Ornamental Fencing",
  "Metal / Driveway Gate",
  "Barrier Gates & Railings",
  "Welding / Repair",
  "Excavation",
  "Snow Removal",
  "Other",
] as const;

// Services that involve a linear fence run (needs feet + height + gate spec)
const FENCE_SERVICES = new Set([
  "Chain Link Fencing",
  "Cedar Fencing",
  "Ornamental Fencing",
]);
// Services that involve a gate (only) — needs gate spec but not linear feet / height
const GATE_ONLY_SERVICES = new Set([
  "Metal / Driveway Gate",
  "Barrier Gates & Railings",
]);

const GATE_OPTIONS = [
  "No gate needed",
  "Single walk gate",
  "Double walk gate",
  "Single drive gate",
  "Double drive gate",
  "Cantilever slide gate",
  "Automated / motorized gate",
] as const;

const HEIGHT_OPTIONS = ["3 ft","4 ft","5 ft","6 ft","7 ft","8 ft","10 ft+","Not sure"] as const;
const TIMELINE_OPTIONS = ["ASAP","Within 2 weeks","1–2 months","Just planning"] as const;

const emptyToUndef = (v: unknown) => (v === "" || v == null ? undefined : v);

const schema = z
  .object({
    service: z.enum(SERVICE_OPTIONS, { message: "Pick a service" }),
    linearFeet: z.preprocess(emptyToUndef, z.coerce.number().min(1).max(100000).optional()),
    fenceHeight: z.preprocess(emptyToUndef, z.enum(HEIGHT_OPTIONS).optional()),
    gate: z.preprocess(emptyToUndef, z.enum(GATE_OPTIONS).optional()),
    city: z.string().trim().min(2, "Enter your city").max(60),
    postal: z.string().trim().max(10).optional().or(z.literal("")),
    timeline: z.enum(TIMELINE_OPTIONS, { message: "Pick a timeline" }),
    name: z.string().trim().min(2, "Enter your name").max(80),
    phone: z.string().trim().min(7, "Enter a phone number").max(30),
    email: z.string().trim().email("Invalid email").max(120),
    notes: z.string().trim().max(1000).optional().or(z.literal("")),
  })
  .superRefine((v, ctx) => {
    if (FENCE_SERVICES.has(v.service)) {
      if (!v.linearFeet || !Number.isFinite(v.linearFeet) || v.linearFeet < 1) {
        ctx.addIssue({ code: "custom", path: ["linearFeet"], message: "Enter approximate linear feet" });
      }
      if (!v.fenceHeight) {
        ctx.addIssue({ code: "custom", path: ["fenceHeight"], message: "Pick a fence height" });
      }
      if (!v.gate) {
        ctx.addIssue({ code: "custom", path: ["gate"], message: "Pick a gate option" });
      }
    } else if (GATE_ONLY_SERVICES.has(v.service)) {
      if (!v.gate) {
        ctx.addIssue({ code: "custom", path: ["gate"], message: "Pick a gate type" });
      }
    }
  });

type FormValues = z.infer<typeof schema>;

type Prefill = {
  service?: FormValues["service"];
  source?: "gallery-tile" | "gallery-lightbox" | "contact-form";
  photo?: string;
};

// Only slug-safe photo IDs (lowercase a–z, digits, hyphen) up to 80 chars.
// Anything else is dropped so a hand-tampered URL can't inject junk into
// notes, analytics payloads, or the admin gallery leads filter.
const PHOTO_SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{0,79})$/;

function readPrefill(): Prefill {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const svc = p.get("service") ?? undefined;
  const src = p.get("source") ?? undefined;
  const photoRaw = p.get("photo") ?? undefined;
  const service = svc && (SERVICE_OPTIONS as readonly string[]).includes(svc)
    ? (svc as FormValues["service"])
    : undefined;
  const source = src === "gallery-tile" || src === "gallery-lightbox" || src === "contact-form"
    ? src
    : undefined;
  const photo = photoRaw && PHOTO_SLUG_RE.test(photoRaw) ? photoRaw : undefined;
  return { service, source, photo };
}

const STEPS = [
  { id: 0, label: "Service" },
  { id: 1, label: "Project" },
  { id: 2, label: "Contact" },
] as const;

function Contact() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [notified, setNotified] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submit = useServerFn(submitLead);

  // Read prefill hints from the URL (e.g. deep links from /gallery lightbox CTA)
  const prefill = readPrefill();

  const form = useForm<FormValues>({
    // Cast is needed only to bridge the schema's preprocess-derived input type
    // (unknown for coerced number/enum fields) with useForm's inferred generic.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    mode: "onTouched",
    defaultValues: {
      service: prefill.service ?? (undefined as unknown as FormValues["service"]),
      linearFeet: undefined,
      fenceHeight: undefined,
      gate: undefined,
      city: "",
      postal: "",
      timeline: undefined as unknown as FormValues["timeline"],
      name: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const { register, handleSubmit, trigger, watch, formState: { errors }, getValues, setError, clearErrors } = form;
  const service = watch("service");
  const isFence = service ? FENCE_SERVICES.has(service) : false;
  const needsGate = service ? isFence || GATE_ONLY_SERVICES.has(service) : false;

  // Advance on prefill or a new selection. Back should leave the service picker open.
  const lastAdvancedService = useRef<FormValues["service"] | undefined>(undefined);
  useEffect(() => {
    if (step === 0 && service && service !== lastAdvancedService.current) {
      const t = setTimeout(() => {
        lastAdvancedService.current = service;
        setStep(1);
      }, 220);
      return () => clearTimeout(t);
    }
  }, [service, step]);

  // Common context appended to every quote analytics event so we can
  // attribute drop-off to specific gallery photos / lightbox sessions.
  const attribution = {
    source: prefill.source,
    photo: prefill.photo,
  };

  // Fire quote_step_enter on every step transition (plus initial mount for step 0).
  const enteredSteps = useRef<Set<number>>(new Set());
  useEffect(() => {
    if (enteredSteps.current.has(step)) return;
    enteredSteps.current.add(step);
    trackQuoteEvent({
      name: "quote_step_enter",
      step,
      step_label: STEPS[step].label,
      service,
      ...attribution,
    });
    if (step === 2) {
      trackQuoteEvent({ name: "quote_review_view", service, ...attribution });
    }
  }, [step, service]);

  const stepFields: Record<0 | 1, (keyof FormValues)[]> = {
    0: ["service"],
    1: (["city", "timeline"] as (keyof FormValues)[])
      .concat(isFence ? (["linearFeet", "fenceHeight", "gate"] as (keyof FormValues)[]) : [])
      .concat(!isFence && needsGate ? (["gate"] as (keyof FormValues)[]) : []),
  };

  const next = async () => {
    if (step === 2) return;
    const currentStep = step as 0 | 1;
    const fields = stepFields[currentStep];
    let ok: boolean;

    if (currentStep === 0) {
      ok = await trigger("service");
    } else {
      // The full Zod schema includes the final contact step. Validating it here
      // prevents superRefine from reporting project-field errors while those
      // later contact fields are intentionally blank, so validate step 1
      // explicitly and leave the full schema for final submission.
      clearErrors(fields);
      const values = getValues();
      const invalid: Array<[keyof FormValues, string]> = [];
      if (isFence && (!values.linearFeet || Number(values.linearFeet) < 1)) invalid.push(["linearFeet", "Enter approximate linear feet"]);
      if (isFence && !values.fenceHeight) invalid.push(["fenceHeight", "Pick a fence height"]);
      if (needsGate && !values.gate) invalid.push(["gate", isFence ? "Pick a gate option" : "Pick a gate type"]);
      if (!values.city || values.city.trim().length < 2) invalid.push(["city", "Enter your city"]);
      if (!values.timeline) invalid.push(["timeline", "Pick a timeline"]);
      invalid.forEach(([field, message]) => setError(field, { type: "manual", message }));
      ok = invalid.length === 0;
    }
    if (ok) {
      trackQuoteEvent({
        name: "quote_step_complete",
        step: currentStep,
        step_label: STEPS[currentStep].label,
        service,
        ...attribution,
      });
      if (currentStep === 0) lastAdvancedService.current = getValues("service");
      setStep(currentStep === 0 ? 1 : 2);
    } else {
      const badFields = fields.filter((f) => Boolean((errors as Record<string, unknown>)[f]));
      trackQuoteEvent({
        name: "quote_validation_error",
        step: currentStep,
        step_label: STEPS[currentStep].label,
        service,
        fields: badFields.length > 0 ? (badFields as string[]) : (fields as string[]),
        ...attribution,
      });
    }
  };
  const back = () => setStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : s));

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    trackQuoteEvent({ name: "quote_submit_attempt", service: values.service, ...attribution });
    try {
      const noteWithAttribution = prefill.photo
        ? `${values.notes ? values.notes + "\n\n" : ""}[from gallery photo: ${prefill.photo}]`
        : values.notes || null;
      const result = await submit({
        data: {
          service: values.service,
          linearFeet: Number.isFinite(values.linearFeet as number) ? Number(values.linearFeet) : null,
          fenceHeight: values.fenceHeight ?? null,
          gate: values.gate ?? null,
          city: values.city,
          postal: values.postal || null,
          timeline: values.timeline,
          name: values.name,
          phone: values.phone,
          email: values.email,
          notes: noteWithAttribution,
          source: prefill.source ?? "contact-form",
        },
      });
      if (!result.ok || !result.id) throw new Error("We could not confirm your request was saved. Please call us.");
      const accepted = await sendBrowserNotification(result.browserEmail);
      setNotified(accepted);
      trackQuoteEvent({ name: "quote_submit_success", service: values.service, ...attribution });
      setDone(true);
    } catch (e) {
      const message =
        (e as Error)?.message ||
        "Something went wrong sending your request. Please call us directly.";
      setSubmitError(message);
      trackQuoteEvent({
        name: "quote_submit_error",
        service: values.service,
        message,
        ...attribution,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const onInvalid = (errs: FieldErrors<FormValues>) => {
    const fields = Object.keys(errs);
    trackQuoteEvent({
      name: "quote_validation_error",
      step: 2,
      step_label: STEPS[2].label,
      service,
      fields,
    });
  };

  if (done) return <ThankYou values={getValues()} notified={notified} />;

  const progress = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <PageShell>
      <section className="border-b border-border grid-lines">
        <div className="container-industrial py-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">Contact</div>
          <h1 className="font-display uppercase text-4xl md:text-5xl">Get a fast, free quote</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">Three quick steps. Same-day callback across the Fraser Valley & Lower Mainland — or call us directly.</p>
        </div>
      </section>

      <section className="container-industrial py-14 grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="lg:col-span-2 border border-border rounded-sm bg-card p-6 md:p-10">
          <Stepper step={step} progress={progress} />

          {step === 0 && <StepService register={register} errors={errors} />}
          {step === 1 && (
            <StepProject
              register={register}
              errors={errors}
              watch={watch}
              isFence={isFence}
              needsGate={needsGate}
            />
          )}
          {step === 2 && (
            <>
              <ReviewCard values={getValues()} isFence={isFence} needsGate={needsGate} onEdit={() => setStep(1)} />
              <StepContact register={register} errors={errors} />
            </>
          )}

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm uppercase tracking-wide border border-border rounded-sm disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            {step < 2 ? (
              <button type="button" onClick={next} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide rounded-sm">
                Next <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide rounded-sm disabled:opacity-70">
                {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Send request <Check className="h-4 w-4" /></>}
              </button>
            )}
          </div>
          {submitError && (
            <div className="mt-4 flex items-start gap-2 border border-destructive/40 bg-destructive/10 text-destructive rounded-sm p-3 text-sm">
              <AlertTriangle className="h-4 w-4 mt-0.5" /> {submitError}
            </div>
          )}
        </form>

        <aside className="space-y-4">
          <div className="border border-border rounded-sm bg-card p-6">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Prefer to talk?</div>
            <a href={SITE.phoneHref} className="mt-3 flex items-center gap-3 text-2xl font-display uppercase hover:text-primary transition">
              <Phone className="h-5 w-5" /> {SITE.phone}
            </a>
            <a href={SITE.emailHref} className="mt-3 flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground break-all">
              <Mail className="h-4 w-4" /> {SITE.email}
            </a>
            <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {SITE.territory}
            </div>
          </div>
          <div className="border border-border rounded-sm bg-card p-6 text-sm text-muted-foreground space-y-3">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Hours</div>
            <div className="flex justify-between"><span>Mon–Fri</span><span className="text-foreground">7:00 – 18:00</span></div>
            <div className="flex justify-between"><span>Saturday</span><span className="text-foreground">8:00 – 16:00</span></div>
            <div className="flex justify-between"><span>Sunday</span><span className="text-foreground">By appointment</span></div>
          </div>
        </aside>
      </section>
      
    </PageShell>
  );
}

function Stepper({ step, progress }: { step: number; progress: number }) {
  return (
    <div className="mb-8">
      <ol className="grid grid-cols-3 gap-2 mb-4">
        {STEPS.map((s) => {
          const state = step === s.id ? "current" : step > s.id ? "done" : "pending";
          return (
            <li key={s.id} className="flex items-center gap-3">
              <span className={
                "h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold border " +
                (state === "current" ? "bg-primary text-primary-foreground border-primary" :
                 state === "done" ? "bg-primary/20 text-primary border-primary" :
                 "bg-background text-muted-foreground border-border")
              }>
                {state === "done" ? <Check className="h-4 w-4" /> : s.id + 1}
              </span>
              <span className={"text-xs uppercase tracking-widest " + (state === "pending" ? "text-muted-foreground" : "text-foreground")}>{s.label}</span>
            </li>
          );
        })}
      </ol>
      <div className="h-1 w-full bg-border/60 rounded-sm overflow-hidden">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

type StepProps = { register: UseFormRegister<FormValues>; errors: FieldErrors<FormValues> };

function StepService({ register, errors }: StepProps) {
  return (
    <div className="space-y-5">
      <FieldLabel>What do you need built?</FieldLabel>
      <div className="grid sm:grid-cols-2 gap-2">
        {SERVICE_OPTIONS.map((opt) => (
          <label key={opt} className="flex items-center gap-3 border border-border rounded-sm px-4 py-3 cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition">
            <input type="radio" value={opt} {...register("service")} className="accent-primary" />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
      <FieldError msg={errors.service?.message} />
      <p className="text-xs text-muted-foreground">Selecting a service takes you to the next step automatically.</p>
    </div>
  );
}

function StepProject({
  register, errors, watch: _watch, isFence, needsGate,
}: StepProps & { watch: UseFormWatch<FormValues>; isFence: boolean; needsGate: boolean }) {
  return (
    <div className="space-y-6">
      {isFence && (
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <FieldLabel>Approximate linear feet</FieldLabel>
            <input type="number" inputMode="numeric" min={1} placeholder="e.g. 120" {...register("linearFeet")} className={inputCls} />
            <FieldError msg={errors.linearFeet?.message} />
          </div>
          <div>
            <FieldLabel>Fence height</FieldLabel>
            <select {...register("fenceHeight")} className={inputCls}>
              <option value="">Choose…</option>
              {HEIGHT_OPTIONS.map((h) => <option key={h} value={h}>{h}</option>)}
            </select>
            <FieldError msg={errors.fenceHeight?.message} />
          </div>
        </div>
      )}
      {needsGate && (
        <div>
          <FieldLabel>{isFence ? "Gate requirements" : "Gate type"}</FieldLabel>
          <div className="grid sm:grid-cols-2 gap-2">
            {GATE_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-3 border border-border rounded-sm px-4 py-3 cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/10 transition">
                <input type="radio" value={opt} {...register("gate")} className="accent-primary" />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </div>
          <FieldError msg={errors.gate?.message} />
        </div>
      )}
      {!isFence && !needsGate && (
        <div className="border border-dashed border-border rounded-sm bg-background/50 p-4 text-sm text-muted-foreground">
          No linear-feet or gate details needed for this service — just where and when.
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <FieldLabel>City / neighbourhood</FieldLabel>
          <input placeholder="e.g. Chilliwack" maxLength={60} {...register("city")} className={inputCls} />
          <FieldError msg={errors.city?.message} />
        </div>
        <div>
          <FieldLabel>Postal code (optional)</FieldLabel>
          <input placeholder="V2R 0A1" maxLength={10} {...register("postal")} className={inputCls} />
        </div>
      </div>
      <div>
        <FieldLabel>Timeline</FieldLabel>
        <select {...register("timeline")} className={inputCls}>
          <option value="">Choose…</option>
          {TIMELINE_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <FieldError msg={errors.timeline?.message} />
      </div>
    </div>
  );
}

function StepContact({ register, errors }: StepProps) {
  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Your name</FieldLabel>
          <input maxLength={80} {...register("name")} className={inputCls} />
          <FieldError msg={errors.name?.message} />
        </div>
        <div>
          <FieldLabel>Phone</FieldLabel>
          <input type="tel" maxLength={30} {...register("phone")} className={inputCls} />
          <FieldError msg={errors.phone?.message} />
        </div>
      </div>
      <div>
        <FieldLabel>Email</FieldLabel>
        <input type="email" maxLength={120} {...register("email")} className={inputCls} />
        <FieldError msg={errors.email?.message} />
      </div>
      <div>
        <FieldLabel>Anything else? (optional)</FieldLabel>
        <textarea rows={4} maxLength={1000} placeholder="Site access, terrain, existing fence to remove…" {...register("notes")} className={inputCls} />
      </div>
    </div>
  );
}

function ReviewCard({
  values, isFence, needsGate, onEdit,
}: { values: FormValues; isFence: boolean; needsGate: boolean; onEdit: () => void }) {
  return (
    <div className="mb-8 border border-border rounded-sm bg-background/50 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs uppercase tracking-widest text-primary">Review project</div>
        <button type="button" onClick={onEdit} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">Edit</button>
      </div>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <ReviewCell label="Service" value={values.service} />
        {isFence && <ReviewCell label="Linear ft" value={values.linearFeet ? `${values.linearFeet} ft` : "—"} />}
        {isFence && <ReviewCell label="Height" value={values.fenceHeight ?? "—"} />}
        {needsGate && <ReviewCell label="Gate" value={values.gate ?? "—"} />}
        <ReviewCell label="City" value={values.city + (values.postal ? `, ${values.postal}` : "")} />
        <ReviewCell label="Timeline" value={values.timeline} />
      </dl>
    </div>
  );
}

function ReviewCell({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="text-foreground">{value || "—"}</div>
    </div>
  );
}

const inputCls =
  "w-full bg-background border border-border rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary";

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{children}</label>;
}
function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-2 text-xs text-destructive">{msg}</p>;
}

function ThankYou({ values, notified }: { values: FormValues; notified: boolean }) {
  const isFence = values.service ? FENCE_SERVICES.has(values.service) : false;
  const needsGate = values.service ? isFence || GATE_ONLY_SERVICES.has(values.service) : false;
  return (
    <PageShell>
      <section className="border-b border-border grid-lines">
        <div className="container-industrial py-20 max-w-2xl">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary text-primary-foreground mb-6">
            <Check className="h-6 w-6" />
          </div>
          <h1 className="font-display uppercase text-4xl md:text-5xl">{notified ? "Request received" : "Request saved — contact us directly"}</h1>
          <p className="mt-4 text-muted-foreground text-lg">
            {notified
              ? `Thanks ${values.name?.split(" ")[0] || ""}. Your ${values.city} enquiry is saved and the notification was accepted for sending. We'll contact you at ${values.phone}.`
              : "Your enquiry is safely saved, but automatic email delivery is unavailable. Email your request directly using the button below, or call us. You do not need to fill in the form again."}
          </p>
          <div className="mt-8 border border-border rounded-sm bg-card p-6 text-sm space-y-2">
            <SummaryRow label="Service" value={values.service} />
            {isFence && <SummaryRow label="Approx." value={`${values.linearFeet ?? "—"} ft @ ${values.fenceHeight ?? "—"}`} />}
            {needsGate && <SummaryRow label="Gate" value={values.gate} />}
            <SummaryRow label="Timeline" value={values.timeline} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {!notified && <a
              href={`mailto:lsfencingandmetalwork@gmail.com?subject=${encodeURIComponent(`Website enquiry — ${values.service} in ${values.city}`)}&body=${encodeURIComponent(Object.entries(values).filter(([, value]) => value != null && value !== "").map(([key, value]) => `${key}: ${value}`).join("\n"))}`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide rounded-sm"
            ><Mail className="h-4 w-4" /> Email this request to LS Fencing</a>}
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wide rounded-sm">
              <Phone className="h-4 w-4" /> Call now — {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 last:border-none pb-2 last:pb-0">
      <span className="text-muted-foreground uppercase tracking-widest text-xs">{label}</span>
      <span className="text-foreground text-right">{value || "—"}</span>
    </div>
  );
}
