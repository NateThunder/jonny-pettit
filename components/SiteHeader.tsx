"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navItems = ["Home", "About", "Work", "Services", "Testimonials", "Contact"];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => {
      if (mediaQuery.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <header className="pt-4 sm:pt-6">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="border-t border-[var(--line)] pt-5 sm:pt-7">
          <nav aria-label="Primary">
            <div className="flex items-center justify-end md:hidden">
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label="Toggle navigation menu"
                className="rounded-sm border border-[var(--line)] px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                <span className="sr-only">Toggle navigation menu</span>
                <span aria-hidden="true" className="flex w-5 flex-col gap-1">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                </span>
              </button>
            </div>

            <ul className="hidden items-center justify-center gap-x-9 gap-y-3 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[var(--muted)] md:flex">
              {navItems.map((item) => {
                const href = item === "Home" ? "#home" : `#${item.toLowerCase()}`;
                return (
                  <li key={item}>
                    <Link
                      className="rounded-sm px-1 py-0.5 transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                      href={href}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {open ? (
              <div id="mobile-nav" className="mt-4 border border-[var(--line)] bg-[var(--background)] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.08)] md:hidden">
                <ul className="grid gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[var(--muted)]">
                  {navItems.map((item) => {
                    const href = item === "Home" ? "#home" : `#${item.toLowerCase()}`;
                    return (
                      <li key={item}>
                        <Link
                          onClick={() => setOpen(false)}
                          className="block rounded-sm px-1 py-1 transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                          href={href}
                        >
                          {item}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}
