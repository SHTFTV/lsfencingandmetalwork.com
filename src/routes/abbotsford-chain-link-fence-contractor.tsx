import guide from "@/lib/abbotsford-residential.json";
import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero, CtaStrip } from "@/components/PageShell";
import { absoluteUrl } from "@/lib/site";

const CANONICAL = absoluteUrl("/abbotsford-chain-link-fence-contractor");

export const Route = createFileRoute("/abbotsford-chain-link-fence-contractor")({
  head: () => ({
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context":"https://schema.org","@graph":[
        {"@type":"Service",name:"Residential black chain-link fencing",url:CANONICAL,
          areaServed:{"@type":"City",name:"Abbotsford, BC"},
          provider:{"@type":"Organization",name:"LS Fencing & Metal Work",url:absoluteUrl("/")}},
        {"@type":"FAQPage",mainEntity:guide.faq.map(({q,a})=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
      ]}) }],
    meta: [
      { title: "Abbotsford Residential Black Chain-Link Fencing | LS Fencing" },
      { name: "description", content: "Compare backyard fence heights, black mesh, privacy slats and gates. See how slopes and rocky ground affect pricing, then request a free on-site estimate." },
      { property: "og:title", content: "Abbotsford Residential Black Chain-Link Fencing" },
      { property: "og:image", content: absoluteUrl("/project-photos/abbotsford-black-chain-link-5774.jpg") },
      { property: "og:description", content: "Compare backyard fence heights, black mesh, privacy slats and gates. See how slopes and rocky ground affect pricing, then request a free on-site estimate." },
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
      <PageHero eyebrow="Abbotsford residential chain-link fencing contractor" title="Abbotsford Residential Black Chain-Link Fencing" intro="Compare backyard fence heights, black mesh, privacy slats and gates. See how slopes and rocky ground affect pricing, then request a free on-site estimate.">
        <a href="/contact" className="inline-block bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold uppercase">Request a free estimate</a>
      </PageHero>
      <section className="container-industrial grid gap-8 py-10 md:grid-cols-2" aria-label="Two different Abbotsford homes">
        <figure>
          <img src="/project-photos/abbotsford-four-foot-5080.jpg" alt="Black chain-link gate viewed across an Abbotsford lawn" className="aspect-[4/3] w-full object-cover"/>
          <figcaption className="mt-4"><a className="underline" href="/projects/abbotsford-four-foot-black-chain-link">Four-foot open mesh and a backyard gate</a><p>At this home the hedge screens the side yard. The view through the gate stays open.</p></figcaption>
        </figure>
        <figure>
          <img src="/project-photos/abbotsford-black-chain-link-5774.jpg" alt="Black privacy slats behind evergreens at a second Abbotsford home" className="aspect-[4/3] w-full object-cover"/>
          <figcaption className="mt-4"><a className="underline" href="/projects/abbotsford-black-chain-link-fence">Six-foot fence with privacy slats at a second home</a><p>Here the owners have screening beside the patio and open mesh along the grass.</p></figcaption>
        </figure>
      </section>
      <article className="container-industrial pb-12">
        <div className="max-w-3xl space-y-5 leading-relaxed">
          <p className="text-sm text-muted-foreground">Abbotsford, BC · Project photos and estimating guide by LS Fencing &amp; Metal Work</p>
          <nav aria-label="Fence pricing guide" className="grid gap-2 border-y border-border py-5">
            {guide.blocks.map((b,i)=>b.type==="h2" && <a key={i} className="underline" href={"#yard-"+i}>{b.text}</a>)}
          </nav>
          {guide.blocks.map((b,i)=>b.type==="h2"? <h2 id={"yard-"+i} key={i} className="scroll-mt-32 pt-6 font-display text-3xl">{b.text}</h2>:<p key={i}>{b.text}</p>)}
          {guide.faq.map(({q,a})=><div key={q}><h3 className="text-xl font-bold">{q}</h3><p>{a}</p></div>)}
          <div className="grid gap-4 border-t pt-6">
            <a className="underline" href="https://www.abbotsford.ca/sites/default/files/2021-02/Fences%20in%20Residential%20Areas%20FAQ.pdf">City of Abbotsford residential fence guidance and height diagrams (PDF)</a>
            <a className="underline" href="/blog/abbotsford-four-foot-black-chain-link-field-notes">How to measure your yard for a fence quote</a>
            <a className="underline" href="/chain-link-fencing">Explore chain-link fencing services</a>
            <a className="font-bold underline" href="/contact">Request an on-site residential fencing estimate in Abbotsford</a>
          </div>
        </div>
      </article>
      <CtaStrip />
    </PageShell>
  );
}
