"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { FolderGit2, Globe, Mail, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ContactSection() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const mailSubject = encodeURIComponent(
      subject || `Portfolio inquiry from ${name || "a visitor"}`
    );

    const mailBody = encodeURIComponent(
      `Name: ${name || "Not provided"}\n\nMessage:\n${message || "Hello Shawal, I would like to connect regarding your portfolio."}`
    );

    window.location.href = `mailto:${portfolioData.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="section-shell py-24">
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s connect for internships, collaborations, or frontend opportunities."
            description="Use the contact form below to open your email client instantly, or connect directly through LinkedIn, GitHub, phone, or email."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal delay={0.05}>
            <div className="grid gap-4">
              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-violet-500/15 p-3 text-violet-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Email</p>
                    <Link
                      href={`mailto:${portfolioData.email}`}
                      className="mt-2 block text-white transition hover:text-violet-200"
                    >
                      {portfolioData.email}
                    </Link>
                    <p className="mt-1 text-sm text-white/55">
                      University: {portfolioData.universityEmail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-200">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">LinkedIn</p>
                    <Link
                      href={portfolioData.socials.linkedin.href}
                      target="_blank"
                      className="mt-2 block text-white transition hover:text-sky-200"
                    >
                      linkedin.com/in/shawalahmad97
                    </Link>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-200">
                    <FolderGit2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">GitHub</p>
                    <Link
                      href={portfolioData.socials.github.href}
                      target="_blank"
                      className="mt-2 block text-white transition hover:text-emerald-200"
                    >
                      github.com/ShawalAhmad10
                    </Link>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4xl p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-white/10 p-3 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Phone</p>
                    <p className="mt-2 text-white">{portfolioData.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-4xl p-6 md:p-8"
            >
              <div className="grid gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-white/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-white/75"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Enter subject"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-white/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Write your message here"
                    className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-white/30"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  Send via Email Client
                </button>

                <p className="text-xs leading-6 text-white/45">
                  This form opens your default email app with the filled subject
                  and message, so the site works without requiring a backend or
                  third-party form service.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}