"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type Tab = "photography" | "videography";

const photoItems = [
  { src: "/placeholders/work-photo-1.jpg", title: "Coastal Wedding Editorial", category: "Weddings" },
  { src: "/placeholders/work-photo-2.jpg", title: "Morning at Home", category: "Families" },
  { src: "/placeholders/work-photo-3.jpg", title: "Art Direction Study", category: "Brand" },
  { src: "/placeholders/work-photo-4.jpg", title: "Autumn Elopement", category: "Weddings" },
  { src: "/placeholders/work-photo-5.jpg", title: "Studio Portrait Story", category: "Editorial" },
  { src: "/placeholders/work-photo-6.jpg", title: "Golden Hour Session", category: "Families" },
];

const videoItems = [
  {
    src: "/placeholders/video-thumb-1.jpg",
    title: "A Summer Weekend",
    runtime: "03:42",
    description: "Wedding film in Napa Valley",
    videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
  },
  {
    src: "/placeholders/video-thumb-2.jpg",
    title: "The New Chapter",
    runtime: "02:58",
    description: "Family documentary session",
    videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
  },
  {
    src: "/placeholders/video-thumb-3.jpg",
    title: "Atelier Portrait",
    runtime: "01:47",
    description: "Brand story short film",
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
  },
];

export function WorkSection() {
  const [activeTab, setActiveTab] = useState<Tab>("photography");
  const [activeVideo, setActiveVideo] = useState<null | (typeof videoItems)[number]>(null);

  useEffect(() => {
    if (!activeVideo) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    document.addEventListener("keydown", onEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const tabBase =
    "rounded-sm border px-3 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] sm:px-4 sm:text-[0.7rem] sm:tracking-[0.25em]";

  const heading = useMemo(
    () => (activeTab === "photography" ? "Selected Photography" : "Featured Films"),
    [activeTab],
  );

  return (
    <section id="work" className="mx-auto mt-16 max-w-[1180px] px-6 sm:mt-24">
      <div className="border-t border-[var(--line)] pt-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">Work</p>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-4xl leading-tight sm:text-5xl">{heading}</h2>
          </div>

          <div className="inline-flex w-full gap-2 border border-[var(--line)] p-1 sm:w-fit">
            <button
              type="button"
              className={`${tabBase} ${
                activeTab === "photography"
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                  : "border-transparent text-[var(--muted)] hover:border-[var(--line)]"
              }`}
              onClick={() => setActiveTab("photography")}
              aria-pressed={activeTab === "photography"}
            >
              Photography
            </button>
            <button
              type="button"
              className={`${tabBase} ${
                activeTab === "videography"
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                  : "border-transparent text-[var(--muted)] hover:border-[var(--line)]"
              }`}
              onClick={() => setActiveTab("videography")}
              aria-pressed={activeTab === "videography"}
            >
              Videography
            </button>
          </div>
        </div>

        {activeTab === "photography" ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photoItems.map((item, index) => (
              <article key={item.title} className="group fade-up" style={{ animationDelay: `${index * 80}ms` }}>
                <div className="relative overflow-hidden">
                  <Image
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    src={item.src}
                    alt={`TODO: Replace with ${item.title} image`}
                    width={840}
                    height={960}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 94vw"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-3 text-sm">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[var(--muted)]">{item.category}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {videoItems.map((item, index) => (
              <article key={item.title} className="fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      src={item.src}
                      alt={`TODO: Replace with thumbnail for ${item.title}`}
                      width={1280}
                      height={720}
                      sizes="(min-width: 1024px) 30vw, 95vw"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                      <span className="flex h-14 min-w-14 items-center justify-center rounded-full border border-white/70 px-4 text-xs font-semibold uppercase tracking-[0.2em] transition-transform group-hover:scale-105">
                        Play
                      </span>
                    </span>
                  </div>
                  <div className="mt-3 border-t border-[var(--line)] pt-3">
                    <p className="font-medium">{item.title}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-[var(--muted)] sm:text-[0.73rem] sm:tracking-[0.22em]">
                      <p>{item.description}</p>
                      <p>{item.runtime}</p>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeVideo ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.title} video player`}
          onClick={() => setActiveVideo(null)}
        >
          <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                className="rounded-sm bg-white px-3 py-1 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                onClick={() => setActiveVideo(null)}
              >
                Close
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <iframe
                className="h-full w-full"
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
