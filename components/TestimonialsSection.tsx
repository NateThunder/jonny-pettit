"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";

const items = [
  {
    name: "Kylie Beard",
    quote:
      "I had tears by the end of our film. Every frame felt natural, and every image looked like a still from our favorite movie.",
    image: "/placeholders/testimonial-1.jpg",
  },
  {
    name: "Marta & Theo",
    quote:
      "Jonny moved through the day quietly, but somehow captured everything. The gallery has depth, tenderness, and so much atmosphere.",
    image: "/placeholders/testimonial-2.jpg",
  },
  {
    name: "The Larkin Family",
    quote:
      "The photos and film became part of our home immediately. Nothing felt posed, but every frame looked intentional and editorial.",
    image: "/placeholders/testimonial-3.jpg",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const item = useMemo(() => items[index], [index]);

  const goPrev = useCallback(() => setIndex((value) => (value - 1 + items.length) % items.length), []);
  const goNext = useCallback(() => setIndex((value) => (value + 1) % items.length), []);

  return (
    <section id="testimonials" className="mx-auto mt-14 max-w-[1180px] px-6 sm:mt-24">
      <div className="border border-[var(--line)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl">Testimonials</h2>
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[var(--muted)] sm:text-[0.78rem] sm:tracking-[0.24em]">
            {index + 1} / {items.length}
          </p>
        </div>

        <div
          className="relative grid lg:grid-cols-[1.35fr_1fr]"
          role="region"
          aria-label="Testimonials carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goPrev();
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              goNext();
            }
          }}
        >
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-xs uppercase tracking-[0.14em] leading-none hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:left-4 sm:block"
            aria-label="Previous testimonial"
          >
            Prev
          </button>

          <div className="relative min-h-[320px] sm:min-h-[430px]">
            <Image
              key={item.image}
              className="h-full w-full object-cover"
              src={item.image}
              alt={`TODO: Replace with testimonial portrait for ${item.name}`}
              width={1460}
              height={1020}
              sizes="(min-width: 1024px) 56vw, 96vw"
            />
          </div>

          <div className="flex items-center border-t border-[var(--line)] p-6 lg:border-l lg:border-t-0 lg:p-12">
            <article key={item.name} className="space-y-5 fade-up">
              <h3 className="font-[family-name:var(--font-serif)] text-3xl leading-tight sm:text-5xl">{item.name}</h3>
              <p className="max-w-[34ch] text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">{item.quote}</p>
              <div className="flex gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="rounded-full border border-[var(--line)] bg-[var(--background)] px-4 py-2 text-xs uppercase tracking-[0.14em] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  aria-label="Previous testimonial"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full border border-[var(--line)] bg-[var(--background)] px-4 py-2 text-xs uppercase tracking-[0.14em] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  aria-label="Next testimonial"
                >
                  Next
                </button>
              </div>
            </article>
          </div>

          <button
            type="button"
            onClick={goNext}
            className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[var(--line)] bg-[var(--background)] px-3 py-2 text-xs uppercase tracking-[0.14em] leading-none hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:right-4 sm:block"
            aria-label="Next testimonial"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
