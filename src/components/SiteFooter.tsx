import { Link } from "@tanstack/react-router";
import { SITE, SERVICES, NAV_PRIMARY } from "@/lib/site";

const SMS_HREF = `sms:${SITE.phoneHref.replace("tel:", "")}`;


const LOCATION_PAGES: ReadonlyArray<{ slug: string; label: string }> = [
  { slug: "chilliwack", label: "Chilliwack" },
  { slug: "abbotsford", label: "Abbotsford" },
  { slug: "langley", label: "Langley" },
  { slug: "aldergrove", label: "Aldergrove" },
  { slug: "surrey", label: "Surrey" },
  { slug: "maple-ridge", label: "Maple Ridge" },
  { slug: "pitt-meadows", label: "Pitt Meadows" },
  { slug: "agassiz", label: "Agassiz" },
  { slug: "harrison-hot-springs", label: "Harrison Hot Springs" },
  { slug: "hope", label: "Hope" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-steel">
      <div className="container-industrial py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="font-display text-xl uppercase">{SITE.name}</div>
          <p className="mt-3 text-sm text-muted-foreground">{SITE.tagline}</p>
          <div className="mt-4 text-sm">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a href={SITE.phoneHref} className="text-primary font-semibold" aria-label={`Call LS Fencing at ${SITE.phone}`}>Call {SITE.phone}</a>
              <a href={SMS_HREF} className="text-primary font-semibold underline-offset-2 hover:underline" aria-label={`Text LS Fencing at ${SITE.phone}`}>Text {SITE.phone}</a>
            </div>
            <a href={SITE.emailHref} className="block text-muted-foreground break-all">{SITE.email}</a>
            <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{SITE.territory}</div>
          </div>
        </div>
        <FooterCol title="Company" items={NAV_PRIMARY} />
        <FooterCol title="Services" items={SERVICES} />
      </div>

      <div className="border-t border-border/60">
        <div className="container-industrial py-8">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Service Areas — Fraser Valley & Metro Vancouver</div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {LOCATION_PAGES.map((l) => (
              <li key={l.slug}>
                <a href={`/locations/${l.slug}`} className="text-foreground/80 hover:text-primary transition">
                  Chain link fencing in {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-industrial py-4 text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span className="uppercase tracking-widest">Serving the Fraser Valley since 2011</span>
        </div>
      </div>
    <div data-iam-credit="true" style={{ boxSizing: 'border-box', width: '100%', gridColumn: '1 / -1', padding: '16px 24px', textAlign: 'center', fontSize: '12px', lineHeight: 1.5, color: 'inherit' }}>Powered by <a rel="nofollow" href="https://www.industryarmymarketing.com/" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Industry Army Marketing</a></div>
</footer>
  );
}

function FooterCol({ title, items }: { title: string; items: readonly { to: string; label: string }[] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{title}</div>
      <ul className="space-y-1.5 text-sm">
        {items.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="text-foreground/80 hover:text-primary transition">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
