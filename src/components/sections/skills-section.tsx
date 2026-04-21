import { CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="A grouped tech stack built around modern frontend development."
            description="My toolkit combines programming fundamentals, production-oriented frontend frameworks, and practical tools for structured application development."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {portfolioData.skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.08}>
              <div className="glass-card h-full rounded-4xl p-6">
                <h3 className="font-(family-name:--font-space-grotesk) text-2xl font-semibold text-white">
                  {group.title}
                </h3>

                <div className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-violet-300" />
                      <span className="text-sm leading-7 text-white/78">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}