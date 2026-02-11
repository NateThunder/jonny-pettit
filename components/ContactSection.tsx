"use client";

import { FormEvent, useState } from "react";

const services = [
  "Wedding Photography",
  "Wedding Films",
  "Family Sessions",
  "Editorial Brand Stories",
];

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto mt-14 max-w-[1180px] px-6 pb-16 sm:mt-20 sm:pb-20">
      <div id="services" className="border-t border-[var(--line)] pt-8">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">Services</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <p key={service} className="border border-[var(--line)] px-4 py-3 text-sm">
              {service}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-10 border border-[var(--line)] p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">Contact</p>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl leading-tight sm:text-4xl">Check availability</h2>
            <p className="mt-4 max-w-[32ch] leading-7 text-[var(--muted)]">
              Tell me about your date, location, and what you are envisioning. I&apos;ll send package details and next steps.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-[var(--muted)]">TODO: Add final pricing + booking process copy.</p>
          </div>

          <form className="grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm" htmlFor="name">
              Name
              <input id="name" name="name" required className="input-base" autoComplete="name" />
            </label>

            <label className="grid gap-2 text-sm" htmlFor="email">
              Email
              <input id="email" name="email" type="email" required className="input-base" autoComplete="email" />
            </label>

            <label className="grid gap-2 text-sm" htmlFor="date">
              Event Date
              <input id="date" name="date" type="date" required className="input-base" />
            </label>

            <label className="grid gap-2 text-sm" htmlFor="service">
              Service
              <select id="service" name="service" required className="input-base">
                <option value="">Select a service</option>
                <option>Wedding Photography</option>
                <option>Wedding Films</option>
                <option>Family Session</option>
                <option>Brand Story</option>
              </select>
            </label>

            <label className="grid gap-2 text-sm sm:col-span-2" htmlFor="message">
              Message
              <textarea id="message" name="message" required className="input-base min-h-24 sm:min-h-28" />
            </label>

            <button
              type="submit"
              className="mt-1 w-fit rounded-sm border border-[var(--accent)] bg-[var(--accent)]/10 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:opacity-70 sm:col-span-2"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Check availability"}
            </button>

            <p className="min-h-6 text-sm text-[var(--muted)] sm:col-span-2" aria-live="polite">
              {status === "success" ? "Thank you. Your message has been queued." : null}
              {status === "error" ? "Something went wrong. Please try again." : null}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
