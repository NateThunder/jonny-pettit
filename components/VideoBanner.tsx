"use client";

import { useEffect, useState } from "react";

export function VideoBanner() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <section aria-label="Featured showreel" className="mt-10 sm:mt-14">
      <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen border-y border-[var(--line)] bg-[#151515]">
        <video
          className="h-[56vh] min-h-[280px] w-full object-cover sm:h-[72vh] sm:min-h-[360px] lg:h-[88vh]"
          poster="/placeholders/hero-main.jpg"
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          controls={reduceMotion}
          aria-label="TODO: Replace with Jonny Pettit showreel"
        >
          <source src="/placeholders/showreel-stock.mp4" type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/30" />
        <p className="absolute bottom-4 left-6 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/85 sm:bottom-6 sm:left-10">
          Stock filler video. TODO: Replace with Jonny&apos;s showreel.
        </p>
      </div>
    </section>
  );
}
