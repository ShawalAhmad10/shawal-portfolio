"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-full border transition duration-300",
          scrolled
            ? "border-white/10 bg-black/45 shadow-[0_16px_60px_rgba(0,0,0,0.38)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="flex items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-sky-400 font-(family-name:--font-space-grotesk) text-sm font-bold text-white shadow-[0_10px_30px_rgba(139,92,246,0.45)]">
              SA
            </span>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white">
                {portfolioData.name}
              </p>
              <p className="text-xs text-white/55">{portfolioData.role}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {portfolioData.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/70 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="#contact"
              className="inline-flex items-center rounded-full border border-violet-400/20 bg-violet-500/15 px-4 py-2 text-sm font-medium text-white transition hover:border-violet-300/40 hover:bg-violet-500/25"
            >
              Let&apos;s Connect
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-white/10 px-4 pb-4 pt-2 md:hidden">
            <nav className="flex flex-col gap-2">
              {portfolioData.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl border border-violet-400/20 bg-violet-500/15 px-4 py-3 text-sm font-medium text-white"
              >
                Let&apos;s Connect
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}