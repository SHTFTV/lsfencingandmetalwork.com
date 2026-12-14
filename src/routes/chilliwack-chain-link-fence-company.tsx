import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaStrip } from "@/components/PageShell";
import { absoluteUrl } from "@/lib/site";

const CANONICAL = absoluteUrl("/chilliwack-chain-link-fence-company");

export const Route = createFileRoute("/chilliwack-chain-link-fence-company")({
  head: () => ({
    meta: [
      { title: "Chain Link Fencing in Chilliwack | LS Fencing & Metal Work" },
      { name: "description", content: "Get a free on-site quote for chain link fencing in Chilliwack. Compare hillside layouts, gates for acreage and galvanized or black mesh for homes and businesses." },
      { property: "og:title", content: "Chain Link Fencing in Chilliwack" },
      { property: "og:image", content: absoluteUrl("/gallery/black-chainlink-hillside-chilliwack.jpg") },
      { property: "og:description", content: "Get a free on-site quote for chain link fencing in Chilliwack. Compare hillside layouts, gates for acreage and galvanized or black mesh for homes and businesses." },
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
      <PageHero eyebrow="Chilliwack, BC · Fence installation" title="Chain Link Fencing in Chilliwack" intro="Get a free on-site quote for chain link fencing in Chilliwack. Compare hillside layouts, gates for acreage and galvanized or black mesh for homes and businesses.">
        <a href="/contact" className="inline-block bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold uppercase">Request a free estimate</a>
      </PageHero>
      <section className="container-industrial grid gap-8 py-12 md:grid-cols-2 md:gap-12">
        <figure>
          <img src="/gallery/black-chainlink-hillside-chilliwack.jpg" alt="Black chain link following a rock wall on a Chilliwack hillside" className="w-full rounded-sm border border-border" />
          <figcaption className="mt-3 text-sm text-muted-foreground">{"Black chain link following a rock wall on a Chilliwack hillside. Photo by LS Fencing & Metal Work."}</figcaption>
        </figure>
        <div className="space-y-5 leading-relaxed">
          <h2 className="font-display text-3xl uppercase">A fence that follows the hillside</h2>
          <p>On this Chilliwack acreage, our crew followed the slope beside a rock wall with black vinyl-coated mesh. On a sloping yard, we look at the low spots under the fence and the high ground a gate would swing across. A short return to flatter ground can improve the entrance.</p>
          <a href="/projects/cantilever-gates-chilliwack" className="block text-primary underline underline-offset-4">See the Chilliwack cantilever gate project</a>
          <h2 className="font-display text-2xl uppercase">Planning a gate for a busy yard</h2>
          <p>Tell us what passes through the opening on an ordinary day and which vehicle needs the most space. We can compare a walk gate, a double swing opening or a sliding gate where there is room alongside the fence. Ask us to include removal and access arrangements in your quote.</p>
          <a href="/blog/chain-link-fencing-abbotsford-chilliwack-slopes-gates" className="block text-primary underline underline-offset-4">Where should the gate go? Compare two Fraser Valley fence lines</a>
          <a href="/chain-link-fencing" className="block underline underline-offset-4">Compare chain link fencing options</a>
        </div>
      </section>
      <CtaStrip />
    </PageShell>
  );
}
