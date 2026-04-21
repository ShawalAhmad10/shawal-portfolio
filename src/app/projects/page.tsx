import Link from "next/link";
import { ArrowLeft, ExternalLink, FolderGit2 } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { portfolioData } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Navbar />

      <section className="relative px-6 pb-24 pt-32 md:px-10">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-violet-400/40 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <Reveal>
            <SectionHeading
              eyebrow="All Projects"
              title="Selected work built with strong frontend focus."
              description="A polished overview of portfolio-ready projects, structured to showcase UI quality, architecture thinking, and product presentation."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {portfolioData.projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-4xl border border-white/10 bg-white/4 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.07]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.22),transparent_35%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
                          {project.category}
                        </span>
                        <h1 className="mt-4 font-(family-name:--font-space-grotesk) text-2xl font-semibold text-white">
                          {project.title}
                        </h1>
                      </div>
                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                        {project.status}
                      </span>
                    </div>

                    <p className="text-sm leading-7 text-white/70">
                      {project.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-white/80"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.githubUrl ? (
                        <Link
                          href={project.githubUrl}
                          target="_blank"
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-violet-400/40 hover:bg-violet-500/10"
                        >
                          <FolderGit2 className="h-4 w-4" />
                          GitHub
                        </Link>
                      ) : null}

                      <Link
                        href={portfolioData.socials.github.href}
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-sky-400/40 hover:bg-white/10"
                      >
                        <ExternalLink className="h-4 w-4" />
                        View Profile
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}