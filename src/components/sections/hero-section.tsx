import Link from "next/link";
import { ArrowRight, FolderGit2, Globe, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { Chip } from "@/components/shared/chip";

export function HeroSection() {
  return (
    <section className="section-shell relative overflow-hidden pb-24 pt-32 md:pb-28 md:pt-40">
      <div className="hero-ring left-[8%] top-[20%] h-48 w-48 bg-violet-500/20" />
      <div className="hero-ring right-[8%] top-[10%] h-56 w-56 bg-sky-500/15" />
      <div className="absolute inset-0 soft-grid" />

      <div className="section-inner relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div>
              <Chip className="border-violet-400/25 bg-violet-500/10 text-violet-100">
                <Sparkles className="mr-2 h-4 w-4" />
                Premium Frontend Portfolio
              </Chip>

              <h1 className="mt-6 max-w-4xl font-(family-name:--font-space-grotesk) text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
                {portfolioData.name}
                <span className="block text-gradient">{portfolioData.role}</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68 md:text-xl">
                {portfolioData.headline}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/62">
                {portfolioData.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/65">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-sky-300" />
                  {portfolioData.location}
                </span>
                <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
                  FAST NUCES • BSCS 2022–2026
                </span>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(255,255,255,0.16)] transition hover:-translate-y-0.5"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-violet-400/35 hover:bg-violet-500/10"
                >
                  Contact Me
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href={portfolioData.socials.linkedin.href}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-sky-400/35 hover:bg-white/10 hover:text-white"
                >
                  <Globe className="h-4 w-4" />
                  LinkedIn
                </Link>

                <Link
                  href={portfolioData.socials.github.href}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:border-violet-400/35 hover:bg-white/10 hover:text-white"
                >
                  <FolderGit2 className="h-4 w-4" />
                  GitHub
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card relative overflow-hidden rounded-4xl p-6 shadow-[0_30px_80px_rgba(0,0,0,0.42)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.28),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.18),transparent_28%)]" />

              <div className="relative z-10">
                <div className="rounded-4xl border border-white/10 bg-black/30 p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-rose-400" />
                    <div className="h-3 w-3 rounded-full bg-amber-300" />
                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>

                  <div className="mt-8 rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      Focus Areas
                    </p>
                    <div className="mt-4 grid gap-3">
                      {[
                        "Next.js App Router",
                        "TypeScript Interfaces",
                        "Tailwind CSS Systems",
                        "AI-Enabled Web UI"
                      ].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white/85"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {portfolioData.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[22px] border border-white/10 bg-white/4 p-4"
                      >
                        <p className="font-(family-name:--font-space-grotesk) text-2xl font-semibold text-white">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-sm text-white/55">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}