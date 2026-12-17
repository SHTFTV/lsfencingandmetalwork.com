import burke from "@/lib/burke-case.json";
import residential from "@/lib/abbotsford-case.json";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaStrip, PageHero, PageShell } from "@/components/PageShell";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { FEATURED_PROJECTS } from "@/lib/featured-projects";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = FEATURED_PROJECTS.find((entry) => entry.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: project }) => {
    if (!project)
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    const study = project.slug === burke.slug ? burke : residential;
    const url = absoluteUrl(`/projects/${project.slug}`);
    const image = absoluteUrl(project.shareImage);
    return {
      scripts: project.slug === study.slug ? [
        { type: "application/ld+json", children: JSON.stringify({
          "@context":"https://schema.org", "@graph":[
            {"@type":"Article", headline:project.title, description:project.description, mainEntityOfPage:url,
              author:{"@type":"Organization",name:"LS Fencing & Metal Work",url:absoluteUrl("/")},
              datePublished:"2026-12-17", inLanguage:"en-CA", spatialCoverage:{"@type":"Place",name:project.location},
              image:project.photos.map(photo=>({"@type":"ImageObject",contentUrl:absoluteUrl(photo.src),caption:photo.alt,creditText:"LS Fencing & Metal Work"}))},
            {"@type":"FAQPage",mainEntity:study.faq.map(({q,a})=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
          ]})}
      ] : [],
      meta: [
        { title: `${project.title} | LS Fencing & Metal Work` },
        { name: "description", content: project.description },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: project.photos[0].alt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();

    const study = project.slug === burke.slug ? burke : residential;
  return (
    <PageShell>
      <PageHero eyebrow={project.location} title={project.title} intro={project.description} />
      <div className="container-industrial space-y-10 py-10">
        <section className="max-w-3xl" aria-labelledby="project-details">
          <h2 id="project-details" className="font-display text-2xl uppercase">
            {project.detailHeading}
          </h2>
          {project.details.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-foreground/85">
              {paragraph}
            </p>
          ))}
        </section>
        <ProjectShowcase
          items={project.photos}
          limit={project.photos.length}
          eyebrow="On site"
          title="Project photographs"
          subtitle="Photos supplied by LS Fencing & Metal Work. Select a photo to open the full view."
          surface={project.slug}
        />
        {project.slug === study.slug && <article className="max-w-3xl space-y-5 leading-relaxed">
          <p className="text-sm text-muted-foreground">Project notes and photography by LS Fencing &amp; Metal Work · December 17, 2026 · {project.location}</p>
          <nav aria-label="In this project" className="grid gap-2 border-y border-border py-5">
            {study.blocks.map((b,i)=>b.type==="h2" && <a key={i} className="underline underline-offset-4" href={"#view-"+i}>{b.text}</a>)}
            <a href="#questions" className="underline">Project questions</a>
          </nav>
          {study.blocks.map((b,i)=>b.type==="h2" ? <h2 id={"view-"+i} key={i} className="scroll-mt-32 pt-6 font-display text-3xl">{b.text}</h2> : b.type==="h3" ? <h3 key={i} className="pt-4 text-xl font-bold">{b.text}</h3> : <p key={i}>{b.text}</p>)}
          <h2 id="questions" className="scroll-mt-32 font-display text-3xl">Project questions</h2>
          {study.faq.map(({q,a})=><div key={q}><h3 className="text-lg font-bold">{q}</h3><p>{a}</p></div>)}
          {project.slug === burke.slug ? <div className="grid gap-3">
            <a className="underline" href="https://www.sd43.bc.ca/burkemountain">School District 43 • Burke Mountain Secondary School</a>
            <a className="underline" href="/commercial-chain-link-fencing">Commercial chain-link fencing services</a>
            <a className="underline" href="/contact">Invite LS Fencing to quote your school project</a>
          </div> : <p><a className="underline" href="/abbotsford-chain-link-fence-contractor">Explore Abbotsford fencing services</a></p>}
        </article>}
        <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-sm">
          <Link
            to="/blog/$slug"
            params={{ slug: project.blogSlug }}
            className="text-red-400 underline underline-offset-4"
          >
            {project.blogTitle}
          </Link>
          <Link to={project.servicePath} className="text-red-400 underline underline-offset-4">
            {project.serviceLabel}
          </Link>
          <Link to="/gallery" className="text-red-400 underline underline-offset-4">
            All project photos
          </Link>
        </div>
      </div>
      <CtaStrip />
    </PageShell>
  );
}
