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
    const url = absoluteUrl(`/projects/${project.slug}`);
    const image = absoluteUrl(project.shareImage);
    return {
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
