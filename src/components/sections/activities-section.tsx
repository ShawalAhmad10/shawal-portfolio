import { Shield, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const icons = [Shield, Users];

export function ActivitiesSection() {
  return (
    <section className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            eyebrow="Activities & Honors"
            title="Campus involvement that reflects responsibility and teamwork."
            description="Beyond coursework and projects, I have also been involved in university activities that strengthened coordination, discipline, and event-level execution."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioData.activities.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="glass-card rounded-4xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-(family-name:--font-space-grotesk) text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-white/68">
                        {item.organization}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}