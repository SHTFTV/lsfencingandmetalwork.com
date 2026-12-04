import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero, CtaStrip } from "@/components/PageShell";
import { FeaturedProjectCards } from "@/components/FeaturedProjectCards";
import { ArrowRight } from "lucide-react";
import { GalleryTile, useLightbox } from "@/components/ImageLightbox";
import { CATEGORIES, PROJECT_GALLERY_ITEMS } from "@/lib/gallery-items";
import imgBlackSchool from "@/assets/gallery/black-vinyl-school-surrey.png";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Project Gallery — Fences, Gates & Metal Work" },
      { name: "description", content: "Photos of chain link, cedar, ornamental fencing, custom gates and welding jobs across the Fraser Valley." },
      { property: "og:title", content: "Project Gallery — Fences, Gates & Metal Work" },
      { property: "og:description", content: "Proof of work across chain link, cedar, ornamental, gates and welding." },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: imgBlackSchool },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: imgBlackSchool },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Page,
});

function Page() {
  const lb = useLightbox(PROJECT_GALLERY_ITEMS, { surface: "gallery" });

  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery"
        title="Proof of Work"
        intro="Fences, gates, handrails, workshop fabrication and site work photographed by LS Fencing & Metal Work. Tap a photo for a closer look."
      />

      <FeaturedProjectCards className="container-industrial py-10" />

      <section className="container-industrial py-10" aria-labelledby="all-project-photos">
        <h2 id="all-project-photos" className="mb-4 font-display text-2xl uppercase">Browse project photographs</h2>
        <p className="mb-4 text-muted-foreground">The first nine photographs show the Abbotsford black chain-link fence and the Chilliwack handrail.</p>
        <p id="luke-photo-update" className="mb-8 border-l-2 border-primary pl-5 text-muted-foreground">The gallery includes archive photographs supplied by Luke, including the October 23, 2026 set of gates, handrails and a baseball backstop. Photo credit: LS Fencing &amp; Metal Work. Locations appear where supplied.</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <a
              key={c}
              href={`#${c.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-xs uppercase tracking-widest border border-border rounded-sm px-3 py-2 hover:border-primary hover:text-primary transition"
            >
              {c}
            </a>
          ))}
        </div>

        <div id="all" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECT_GALLERY_ITEMS.map((it, i) => (
            <GalleryTile
              key={it.src}
              id={PROJECT_GALLERY_ITEMS.findIndex(item => item.category === it.category) === i ? it.category.toLowerCase().replace(/\s+/g, "-") : undefined}
              item={it}
              onClick={() => lb.openAt(i)}
              refCallback={lb.registerTile(i)}
            />
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-4">
          <Link to="/projects/heatherbrae-builders-surrey" className="group border border-border rounded-sm bg-card p-5 hover:border-primary transition">
            <div className="text-xs uppercase tracking-widest text-primary">Case study</div>
            <div className="font-display text-lg uppercase mt-1">Heatherbrae Builders — Surrey</div>
            <div className="mt-3 text-sm text-muted-foreground flex items-center gap-2">Read <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" /></div>
          </Link>
          <Link to="/projects/cantilever-gates-chilliwack" className="group border border-border rounded-sm bg-card p-5 hover:border-primary transition">
            <div className="text-xs uppercase tracking-widest text-primary">Case study</div>
            <div className="font-display text-lg uppercase mt-1">Cantilever Gates — Chilliwack</div>
            <div className="mt-3 text-sm text-muted-foreground flex items-center gap-2">Read <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" /></div>
          </Link>
          <Link to="/projects/railing-installation-maple-ridge" className="group border border-border rounded-sm bg-card p-5 hover:border-primary transition">
            <div className="text-xs uppercase tracking-widest text-primary">Case study</div>
            <div className="font-display text-lg uppercase mt-1">MMCD Railing — Maple Ridge</div>
            <div className="mt-3 text-sm text-muted-foreground flex items-center gap-2">Read <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" /></div>
          </Link>
        </div>
      </section>

      {lb.overlay}
      <CtaStrip />
    </PageShell>
  );
}
