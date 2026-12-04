import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/lib/featured-projects";

export function FeaturedProjectCards({ className }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="featured-projects">
      <h2 id="featured-projects" className="font-display text-3xl uppercase">
        Featured projects
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="overflow-hidden rounded-sm border border-border bg-card"
          >
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="block h-full hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
            >
              <img
                src={project.shareImage}
                alt={project.photos[0].alt}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="aspect-[1200/630] w-full object-cover"
              />
              <div className="p-5 sm:p-6">
                <p className="text-xs uppercase tracking-widest text-red-400">{project.location}</p>
                <h3 className="mt-2 font-display text-xl uppercase">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm text-red-400">
                  View project <ArrowRight aria-hidden className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
