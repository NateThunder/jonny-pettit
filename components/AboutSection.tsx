import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="mt-12 bg-[var(--panel)] py-14 text-[var(--panel-text)] sm:mt-16 sm:py-24">
      <div className="mx-auto grid max-w-[1180px] gap-8 px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
        <div className="space-y-6">
          <p className="max-w-[32ch] font-[family-name:var(--font-serif)] text-2xl leading-tight text-[var(--panel-highlight)] sm:max-w-[37ch] sm:text-4xl">
            Connection, light, and atmosphere shape every frame.
          </p>

          <div className="space-y-5 text-[0.98rem] leading-7 text-[#d5d2cb] sm:text-[1.03rem] sm:leading-8">
            <p className="max-w-[44ch]">
              I create story-led films and editorial photographs designed to feel timeless. The in-between moments become
              heirlooms when they are captured with intention.
            </p>
            <p className="max-w-[44ch]">
              Whether it is a wedding weekend, a family season, or brand storytelling, my work balances gentle direction
              with documentary honesty so your final gallery feels like memory, not performance.
            </p>
            <p className="max-w-[44ch]">
              TODO: Replace this copy with Jonny&apos;s voice, approach, and service details.
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="hidden w-px bg-white/35 lg:block" />

        <div className="relative mt-2 lg:mt-0">
          <div className="relative w-full max-w-[430px]">
            <Image
              className="w-full object-cover"
              src="/placeholders/about-portrait.jpg"
              alt="TODO: Replace with Jonny's portrait"
              width={900}
              height={1160}
              sizes="(min-width: 1024px) 32vw, 90vw"
            />
            <p className="pointer-events-none absolute -left-2 -top-7 font-[family-name:var(--font-serif)] text-5xl leading-[0.84] text-[var(--accent)] sm:-left-8 sm:-top-12 sm:text-7xl lg:-left-12 lg:text-8xl">
              Hi, I&apos;m
              <br />
              Jonny
            </p>
          </div>

          <p className="mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#d5d2cb] sm:mt-8 sm:text-[0.84rem] sm:tracking-[0.24em]">
            Family Films &amp; Editorial Photography
          </p>
        </div>
      </div>
    </section>
  );
}
