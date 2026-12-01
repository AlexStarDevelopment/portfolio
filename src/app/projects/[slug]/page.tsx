import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import { getProject, projects } from "../../data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} | Alex Star`,
    description: project.caseStudy.problem,
  };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-accent font-mono text-sm mb-4 tracking-wide">
      {children}
    </h2>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { caseStudy } = project;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main className="px-6 pt-32 pb-24">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/#projects"
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            &larr; All projects
          </Link>

          <header className="mt-8 mb-10">
            <p className="text-accent font-mono text-sm mb-2 tracking-wide">
              Case Study &middot; {caseStudy.timeline}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-light transition-colors"
              >
                View Live Site
              </a>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-hover transition-colors"
                >
                  Source on GitHub
                </a>
              )}
            </div>
          </header>

          <div className="overflow-hidden rounded-xl border border-border bg-surface mb-16">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={project.imageWidth ?? 1280}
              height={project.imageHeight ?? 800}
              className="w-full h-auto"
              priority
            />
          </div>

          <section className="mb-16">
            <SectionHeading>The Problem</SectionHeading>
            <p className="text-lg text-foreground leading-relaxed">
              {caseStudy.problem}
            </p>
          </section>

          <section className="mb-16">
            <SectionHeading>Key Decisions</SectionHeading>
            <div className="space-y-10">
              {caseStudy.decisions.map((decision) => (
                <div key={decision.title}>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {decision.title}
                  </h3>
                  <p className="text-muted leading-relaxed">{decision.body}</p>
                </div>
              ))}
            </div>
          </section>

          {caseStudy.didntWork && (
            <section className="mb-16">
              <SectionHeading>What Didn&apos;t Work</SectionHeading>
              <div className="rounded-xl border border-border bg-surface p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {caseStudy.didntWork.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {caseStudy.didntWork.body}
                </p>
              </div>
            </section>
          )}

          <section className="mb-16">
            <SectionHeading>Results</SectionHeading>
            <ul className="space-y-3">
              {caseStudy.results.map((result) => (
                <li
                  key={result}
                  className="flex items-start gap-3 text-foreground"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  {result}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-16">
            <SectionHeading>Stack</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-surface px-3 py-1 text-xs font-medium text-accent-light border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <footer className="border-t border-border pt-8">
            <p className="text-sm text-muted mb-2">Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="text-xl font-semibold text-foreground hover:text-accent-light transition-colors"
            >
              {next.title} &rarr;
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
