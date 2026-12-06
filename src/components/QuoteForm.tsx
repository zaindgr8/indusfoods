"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const products = [
  "1121 Basmati (Extra Long)",
  "Super Basmati",
  "Super Kernel Basmati",
  "PK-386 Aromatic",
  "Sella / Parboiled",
  "Not sure yet",
];

const field =
  "w-full rounded-lg border border-teal/15 bg-white px-4 py-3 text-ink placeholder:text-muted/60 focus:border-teal focus:outline-none focus:ring-2 focus:ring-saffron/50";

/** Opens the visitor's email app with the enquiry filled in. */
export function QuoteForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name")}`,
      `Company: ${d.get("company")}`,
      `Email: ${d.get("email")}`,
      `Product: ${d.get("product")}`,
      `Volume: ${d.get("volume")}`,
      `Destination: ${d.get("destination")}`,
      "",
      String(d.get("message") ?? ""),
    ].join("\n");
    const subject = `Rice quote request — ${d.get("company") || d.get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-semibold">
        Your name
        <input name="name" required className={field} placeholder="Full name" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Company
        <input name="company" className={field} placeholder="Business name" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Email
        <input name="email" type="email" required className={field} placeholder="you@company.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Rice variety
        <select name="product" className={field} defaultValue={products[0]}>
          {products.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Monthly volume
        <select name="volume" className={field} defaultValue="1 container (≈25 MT)">
          <option>Trial order / under 1 container</option>
          <option>1 container (≈25 MT)</option>
          <option>2–5 containers</option>
          <option>5+ containers</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Destination city / port
        <input name="destination" className={field} placeholder="e.g. Houston, TX" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        Anything else?
        <textarea
          name="message"
          rows={4}
          className={field}
          placeholder="Packing size, private label, crop year, delivery timing…"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-teal px-7 py-3.5 font-semibold text-cream transition hover:bg-teal-deep focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/60"
        >
          Send quote request
        </button>
        <p className="text-sm text-muted" aria-live="polite">
          {sent
            ? "Your email app should open with the request filled in."
            : `Or email us directly at ${site.email}`}
        </p>
      </div>
    </form>
  );
}
