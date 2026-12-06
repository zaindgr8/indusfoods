import { Logo, LogoMark } from "@/components/Logo";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";

const nav = [
  { href: "#rice", label: "Our rice" },
  { href: "#why", label: "Why Indus" },
  { href: "#process", label: "How it works" },
  { href: "#packing", label: "Packing" },
  { href: "#contact", label: "Contact" },
];

const rices = [
  {
    family: "Basmati",
    name: "1121 Basmati",
    note: "Extra-long grain",
    body: "The longest grain we carry. Cooks up separate and fluffy, roughly doubling in length. The first choice for biryani, pulao and restaurant plates.",
    specs: [
      ["Grain length", "8.3 mm+ (typical)"],
      ["Forms", "Steam · Golden Sella · Creamy Sella"],
    ],
  },
  {
    family: "Basmati",
    name: "Super Basmati",
    note: "Pakistan’s classic",
    body: "Pakistan’s signature Basmati, grown in the Punjab. A natural fragrance and soft, slender grain that households know by smell.",
    specs: [
      ["Grain length", "7.0 mm+ (typical)"],
      ["Forms", "Steam · Sella · Brown"],
    ],
  },
  {
    family: "Basmati",
    name: "Super Kernel Basmati",
    note: "Aroma and length",
    body: "A long, slim grain with a strong aroma. A good balance of length, fragrance and price for retail packs and catering.",
    specs: [
      ["Grain length", "7.3 mm+ (typical)"],
      ["Forms", "Steam · Sella"],
    ],
  },
  {
    family: "Aromatic",
    name: "PK-386 Aroma Rice",
    note: "Value aromatic long grain",
    body: "A fragrant long-grain rice at a lower price than Basmati. Suits daily cooking, food service and price-led retail.",
    specs: [
      ["Grain length", "6.8 mm+ (typical)"],
      ["Forms", "Steam · Sella"],
    ],
  },
];

const reasons = [
  {
    title: "Sourced at origin",
    body: "We buy direct from mills in Pakistan’s rice belt, with no layers of traders between the field and your warehouse.",
  },
  {
    title: "Checked before it ships",
    body: "Each lot is checked for grain length, moisture, broken percentage and purity. You get a spec sheet, and pre-shipment samples on request.",
  },
  {
    title: "Paperwork handled",
    body: "Phytosanitary certificate, certificate of origin, packing list and bill of lading come with every shipment, ready for customs.",
  },
  {
    title: "Your brand, your size",
    body: "Retail and bulk packing in our bags or under your own label, from 1 kg pouches to 50 kg sacks.",
  },
];

const steps = [
  { n: "01", title: "Tell us what you need", body: "Variety, form, volume, packing and destination. We reply with a quote and spec sheet." },
  { n: "02", title: "Approve a sample", body: "We send a sample from the actual lot so what you approve is what you receive." },
  { n: "03", title: "Milled, sorted and packed", body: "Cleaned, colour-sorted and packed at origin to your specification and label." },
  { n: "04", title: "Shipped from Karachi", body: "Loaded at Karachi or Port Qasim, with tracking and documents shared at every step." },
  { n: "05", title: "Cleared and delivered", body: "We coordinate customs clearance and delivery to your port or warehouse." },
];

const packs = ["1 kg", "2 kg", "5 kg", "10 kg", "20 kg", "25 kg", "40 kg", "50 kg"];

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-teal/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <a href="#top" aria-label="Indus Foods home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-ink/80 lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-teal">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-teal px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-teal-deep sm:px-5"
          >
            <span className="sm:hidden">Get a quote</span>
            <span className="hidden sm:inline">Request a quote</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-32 lg:pt-24">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-teal">
                <span className="h-px w-10 bg-saffron" />
                Rice importers · Grown in Pakistan
              </p>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-teal sm:text-5xl lg:text-[3.6rem]">
                Basmati and aromatic rice, imported direct from&nbsp;Pakistan.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Indus Foods brings export-quality rice from the mills of the Punjab to wholesalers,
                distributors, grocers and kitchens, with consistent grain, clear specs and paperwork done right.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-teal px-7 py-3.5 font-semibold text-cream shadow-lg shadow-teal/20 transition hover:bg-teal-deep"
                >
                  Get a price
                </a>
                <a
                  href="#rice"
                  className="rounded-full border border-teal/25 px-7 py-3.5 font-semibold text-teal transition hover:border-teal hover:bg-teal/5"
                >
                  See our rice
                </a>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-teal/10 pt-8">
                {[
                  ["Origin", "Punjab, Pakistan"],
                  ["Varieties", "Basmati & Aroma"],
                  ["Orders", "Trial to full FCL"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">{k}</dt>
                    <dd className="mt-1.5 font-display font-semibold text-teal">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Sack label visual, from the brand "in use" page */}
            <div className="relative mx-auto w-full max-w-md">
              <LogoMark
                className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 opacity-[0.07]"
                ring="var(--color-teal)"
                grain="var(--color-teal)"
              />
              <div className="relative rotate-[1.5deg] rounded-2xl bg-sand p-8 shadow-2xl shadow-teal/15 ring-1 ring-teal/10">
                <Logo />
                <div className="mt-6 bg-teal py-3 text-center font-display text-sm font-bold tracking-[0.3em] text-cream">
                  EXPORT QUALITY
                </div>
                <dl className="mt-5 text-sm">
                  {[
                    ["Product", "1121 Basmati · Steam"],
                    ["Origin", "Pakistan"],
                    ["Net weight", "25 kg"],
                    ["Crop", "New crop"],
                    ["Loaded at", "Port Qasim, Karachi"],
                    ["Destination", "Your port"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-ink/15 py-2.5">
                      <dt className="font-semibold uppercase tracking-[0.12em] text-ink">{k}</dt>
                      <dd className="text-right text-ink/75">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-center text-xs tracking-[0.25em] text-ink/60">CARTON / SACK LABEL</p>
              </div>
              <div className="absolute -bottom-14 -left-8 hidden -rotate-6 rounded-xl bg-teal px-5 py-4 text-cream shadow-xl sm:block">
                <p className="font-display text-2xl font-bold text-saffron">Long grain</p>
                <p className="text-xs tracking-[0.2em]">SORTED · SAMPLED · SHIPPED</p>
              </div>
            </div>
          </div>
        </section>

        {/* Origin strip */}
        <section className="river-lines bg-teal text-cream">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
            <p className="max-w-2xl font-display text-xl font-semibold leading-snug sm:text-2xl">
              The Indus River has fed the rice fields of the Punjab for thousands of years.{" "}
              <span className="text-saffron">We bring that harvest to your shelf.</span>
            </p>
            <LogoMark className="h-20 w-20 shrink-0" ring="var(--color-cream)" />
          </div>
        </section>

        {/* Products */}
        <section id="rice" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">Our rice</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-teal sm:text-4xl">
                Pakistani Basmati and aromatic varieties
              </h2>
              <p className="mt-4 text-lg text-muted">
                Every variety comes as steam (white), sella (parboiled) or brown, in new or aged crop. Full spec
                sheets with moisture, broken % and purity come with every quote.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {rices.map((r) => (
                <article
                  key={r.name}
                  className="group flex flex-col rounded-2xl border border-teal/10 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-teal/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${
                          r.family === "Basmati" ? "bg-teal text-cream" : "bg-saffron text-ink"
                        }`}
                      >
                        {r.family}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold text-teal">{r.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-muted">{r.note}</p>
                    </div>
                    <LogoMark className="h-12 w-12 opacity-80 transition group-hover:opacity-100" />
                  </div>
                  <p className="mt-5 leading-relaxed text-ink/80">{r.body}</p>
                  <dl className="mt-auto pt-6 text-sm">
                    {r.specs.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-t border-teal/10 py-3">
                        <dt className="font-semibold text-ink">{k}</dt>
                        <dd className="text-right text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="scroll-mt-24 bg-sand/60">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">Why Indus Foods</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-teal sm:text-4xl">
                A short supply chain you can see into
              </h2>
              <p className="mt-4 text-lg text-muted">
                Importing rice should not mean guessing what is in the container. We stay close to the mills
                and keep you informed from sample to delivery.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <div key={r.title} className="rounded-2xl bg-cream p-7 ring-1 ring-teal/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal font-display text-sm font-bold text-saffron">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-teal">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">How it works</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-teal sm:text-4xl">
                From the paddy to your port
              </h2>
            </div>
            <ol className="mt-14 grid gap-8 md:grid-cols-5">
              {steps.map((s) => (
                <li key={s.n} className="relative border-t-2 border-saffron pt-6">
                  <span className="font-display text-sm font-bold text-saffron">{s.n}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-teal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Packing & private label */}
        <section id="packing" className="river-lines scroll-mt-24 bg-teal text-cream">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">Packing & private label</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Packed the way your customers buy it
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-cream/75">
                Retail pouches and bags for grocery shelves, bulk sacks for restaurants and repackers. Use the
                Indus Foods label or print your own brand at origin.
              </p>
              <ul className="mt-8 grid gap-3 text-cream/90 sm:grid-cols-2">
                {["PP woven bags", "Non-woven & jute bags", "BOPP printed bags", "Vacuum & zipper pouches"].map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-saffron" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {packs.map((p, i) => (
                <div
                  key={p}
                  className="flex aspect-[3/4] flex-col items-center justify-end rounded-xl bg-cream/[0.06] pb-4 ring-1 ring-cream/15"
                  style={{ paddingTop: `${(packs.length - i) * 0.4}rem` }}
                >
                  <LogoMark className="mb-auto mt-3 h-8 w-8" ring="var(--color-cream)" />
                  <span className="font-display text-lg font-bold text-saffron">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Beyond rice */}
        <section>
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="flex flex-col gap-8 rounded-3xl border border-teal/10 bg-white p-10 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">Beyond rice</p>
                <h2 className="mt-3 font-display text-2xl font-bold text-teal sm:text-3xl">
                  Import and export across more Pakistani staples
                </h2>
                <p className="mt-3 text-muted">
                  Rice is our focus today. We also source spices, dates and pulses on request. Ask us what you
                  are looking for.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {["Spices", "Dates", "Pulses"].map((x) => (
                  <span key={x} className="rounded-full bg-cream px-5 py-2.5 font-display font-semibold text-teal ring-1 ring-teal/15">
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 bg-sand/60">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-saffron">Request a quote</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-teal sm:text-4xl">
                Tell us what you need
              </h2>
              <p className="mt-4 text-lg text-muted">
                Share the variety, volume and destination. We’ll reply with pricing, a spec sheet and lead times,
                usually within one business day.
              </p>
              <dl className="mt-10 space-y-5">
                {[
                  ["Email", site.email, `mailto:${site.email}`],
                  ["Phone", site.phone, `tel:${site.phone.replace(/[^+\d]/g, "")}`],
                  ["Office", site.address, null],
                ].map(([k, v, href]) => (
                  <div key={k}>
                    <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">{k}</dt>
                    <dd className="mt-1 font-display text-lg font-semibold text-teal">
                      {href ? (
                        <a href={href} className="hover:underline">
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {site.whatsapp && (
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  className="mt-8 inline-flex rounded-full bg-saffron px-6 py-3 font-semibold text-ink transition hover:brightness-95"
                >
                  Chat on WhatsApp
                </a>
              )}
            </div>
            <div className="rounded-3xl bg-cream p-8 shadow-xl shadow-teal/5 ring-1 ring-teal/10 sm:p-10">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-teal-deep text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-cream/70">{site.tagline}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm text-cream/80">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-saffron">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-cream/10">
          <p className="mx-auto max-w-7xl px-5 py-6 text-xs tracking-[0.15em] text-cream/50 sm:px-8">
            © INDUS FOODS LLC · IMPORT · EXPORT
          </p>
        </div>
      </footer>
    </>
  );
}
