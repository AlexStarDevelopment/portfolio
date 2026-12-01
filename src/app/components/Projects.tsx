import Image from "next/image";
import Link from "next/link";
import FadeIn from "./FadeIn";
import TiltCard from "./TiltCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <p className="text-accent font-mono text-sm mb-2 tracking-wide">
            Featured Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-16">
            Projects
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-20">
          {projects.map((project, i) => (
            <FadeIn key={project.title}>
              <div
                className={`flex flex-col gap-8 lg:flex-row lg:gap-12 ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image with 3D tilt */}
                <TiltCard className="flex-1">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group relative block overflow-hidden rounded-xl border border-border bg-surface"
                  >
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      width={project.imageWidth ?? 1280}
                      height={project.imageHeight ?? 800}
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
                  </Link>
                </TiltCard>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {project.title}
                  </h3>
                  <p className="text-muted leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface px-3 py-1 text-xs font-medium text-accent-light border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                    >
                      Read Case Study
                      <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                    </Link>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                    >
                      View Live Site
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
