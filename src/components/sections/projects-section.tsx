import Link from "next/link";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell py-24">
      <div className="section-inner">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="flex-1">
            <SectionHeading
              eyebrow="Projects"
              title="Featured work designed to strengthen product, UI, and portfolio value."
              description="These projects highlight frontend execution, structured thinking, and presentation quality across personal branding, admin dashboards, SaaS interfaces, and AI-oriented products."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-violet-400/35 hover:bg-violet-500/10"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolioData.projects.slice(0, 3).map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <article className="group glass-card relative h-full overflow-hidden rounded-4xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/35">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.22),transparent_35%)] opacity-0 transition duration-300 group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-(family-name:--font-space-grotesk) text-2xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/67">
                    {project.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {project.highlights.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-white/78"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-2">
                    <Link
                      href={project.githubUrl ?? portfolioData.socials.github.href}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition hover:text-white"
                    >
                      <FolderGit2 className="h-4 w-4" />
                      View on GitHub
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}