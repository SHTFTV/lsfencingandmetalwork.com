import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaStrip } from "@/components/PageShell";
import { absoluteUrl } from "@/lib/site";

const CANONICAL = absoluteUrl("/abbotsford-chain-link-fence-contractor");

export const Route = createFileRoute("/abbotsford-chain-link-fence-contractor")({
  head: () => ({
    meta: [
      { title: "Chain Link Fencing in Abbotsford | LS Fencing & Metal Work" },
      { name: "description", content: "Plan black or galvanized chain link fencing in Abbotsford for yards, acreage and commercial sites. Get a free on-site quote for mesh, privacy slats and gates." },
      { property: "og:title", content: "Chain Link Fencing in Abbotsford" },
      { property: "og:image", content: absoluteUrl("/project-photos/abbotsford-black-chain-link-5774.jpg") },
      { property: "og:description", content: "Plan black or galvanized chain link fencing in Abbotsford for yards, acreage and commercial sites. Get a free on-site quote for mesh, privacy slats and gates." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Abbotsford, BC · Fence installation" title="Chain Link Fencing in Abbotsford" intro="Plan black or galvanized chain link fencing in Abbotsford for yards, acreage and commercial sites. Get a free on-site quote for mesh, privacy slats and gates.">
        <a href="/contact" className="inline-block bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold uppercase">Request a free estimate</a>
      </PageHero>
      <section className="container-industrial grid gap-8 py-12 md:grid-cols-2 md:gap-12">
        <figure>
          <img src="/project-photos/abbotsford-black-chain-link-5774.jpg" alt="Six-foot black chain link fence screened by privacy slats behind evergreens in Abbotsford" className="w-full rounded-sm border border-border" />
          <figcaption className="mt-3 text-sm text-muted-foreground">{"Six-foot black chain link fence screened by privacy slats behind evergreens in Abbotsford. Photo by LS Fencing & Metal Work."}</figcaption>
        </figure>
        <div className="space-y-5 leading-relaxed">
          <h2 className="font-display text-3xl uppercase">Privacy where the patio meets the fence</h2>
          <p>On this Abbotsford installation, our crew fitted black privacy slats behind the evergreens and left the mesh open along the grass. From the patio, mark the section you want screened. From the driveway, decide where you still want a view through the gate.</p>
          <a href="/projects/abbotsford-black-chain-link-fence" className="block text-primary underline underline-offset-4">See the full Abbotsford fence project</a>
          <h2 className="font-display text-2xl uppercase">What to include in your Abbotsford quote</h2>
          <p>For a backyard, show us where the mower needs to turn. For a farm or commercial yard, include the approach used by your widest trailer. We can price the fence, screened sections, gate openings and removal of old fencing separately.</p>
          <a href="/blog/chain-link-fencing-abbotsford-chilliwack-slopes-gates" className="block text-primary underline underline-offset-4">Where should the gate go? Compare two Fraser Valley fence lines</a>
          <a href="/chain-link-fencing" className="block underline underline-offset-4">Compare chain link fencing options</a>
        </div>
      </section>
      <CtaStrip />
    </PageShell>
  );
}
