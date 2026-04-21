import { Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Chip } from "@/components/shared/chip";

export function AboutSection() {
  return (
    <section id="about" className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="A frontend-focused builder with product mindset and visual discipline."
            description="I aim to create interfaces that are not only functional, but also deliberate, polished, and memorable. My strength is combining clean structure with strong visual hierarchy so the end result feels professional from the first glance."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.05}>
            <div className="glass-card rounded-4xl p-7 md:p-8">
              <p className="text-base leading-8 text-white/70">
                {portfolioData.about}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {portfolioData.interests.map((interest) => (
                  <Chip key={interest}>{interest}</Chip>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-4">
              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-violet-500/15 p-3 text-violet-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Primary Email</p>
                    <p className="mt-2 text-white">{portfolioData.email}</p>
                    <p className="mt-1 text-sm text-white/55">
                      University: {portfolioData.universityEmail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-200">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Phone</p>
                    <p className="mt-2 text-white">{portfolioData.phone}</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Location</p>
                    <p className="mt-2 text-white">{portfolioData.location}</p>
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