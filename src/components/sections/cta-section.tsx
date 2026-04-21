import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

export function CtaSection() {
  return (
    <section className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(135deg,rgba(139,92,246,0.18),rgba(56,189,248,0.12),rgba(255,255,255,0.04))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.38)] md:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_20%)]" />

            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Open to opportunities
              </span>

              <h2 className="mt-5 font-(family-name:--font-space-grotesk) text-3xl font-semibold text-white md:text-5xl">
                Looking for a frontend developer with strong visual standards?
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                I am actively building polished, recruiter-ready projects and
                modern interfaces with Next.js, TypeScript, and Tailwind CSS.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/12"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}