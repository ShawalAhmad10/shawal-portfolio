import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function EducationSection() {
  return (
    <section id="education" className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation that supports structured software thinking."
            description="My academic background combines current computer science study with a disciplined learning path, helping me approach software development with both technical depth and consistent growth."
          />
        </Reveal>

        <div className="mt-12 grid gap-6">
          {portfolioData.education.map((item, index) => (
            <Reveal key={item.institution} delay={index * 0.08}>
              <div className="glass-card rounded-4xl p-6 md:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-violet-500/15 p-3 text-violet-200">
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-(family-name:--font-space-grotesk) text-2xl font-semibold text-white">
                        {item.institution}
                      </h3>
                      <p className="mt-2 text-white/72">{item.degree}</p>
                    </div>
                  </div>

                  <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/65">
                    {item.duration}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}