import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="section-shell border-t border-white/10 py-10">
      <div className="section-inner flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-(family-name:--font-space-grotesk) text-lg font-semibold text-white">
            {portfolioData.name}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
            Frontend Developer and BS Computer Science student building modern,
            polished, and portfolio-ready web interfaces.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-white/60 md:items-end">
          <div className="flex flex-wrap gap-4">
            <Link
              href={portfolioData.socials.linkedin.href}
              target="_blank"
              className="transition hover:text-white"
            >
              LinkedIn
            </Link>
            <Link
              href={portfolioData.socials.github.href}
              target="_blank"
              className="transition hover:text-white"
            >
              GitHub
            </Link>
            <Link
              href={portfolioData.socials.email.href}
              className="transition hover:text-white"
            >
              Email
            </Link>
          </div>

          <p>
            © {new Date().getFullYear()} {portfolioData.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}