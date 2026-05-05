import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, Palette, Layers, Zap, Shield, Target, MessageCircle, Quote, Star } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { whatsappLink } from "@/lib/contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ultra Inks — High-Performance Printing Inks in Zimbabwe" },
      { name: "description", content: "Specialist supplier of durable, high-adhesion printing inks for plastics (HDPE, LDPE, PP, PVC) and commercial print. Based in Belvedere, Harare." },
      { property: "og:title", content: "Ultra Inks — High-Performance Printing Inks in Zimbabwe" },
      { property: "og:description", content: "Technical partners to Zimbabwe's packaging and printing industry. Custom Pantone color matching." },
    ],
  }),
  component: HomePage,
});

const HIGHLIGHTS = [
  { to: "/products", icon: Palette, title: "Full Color Spectrum", body: "CMYK process colors, vibrant solids and high-opacity industrial whites — ready off the shelf." },
  { to: "/custom-color", icon: Target, title: "Custom Color Matching", body: "Precision Pantone-matched bespoke inks. Consistent brand color, batch after batch." },
  { to: "/plastics", icon: Layers, title: "Plastics Specialization", body: "Substrate-tuned formulas that bond, dry fast and resist scratches on HDPE, LDPE, PP and PVC." },
] as const;

const FEATURES = [
  { icon: Shield, title: "Superior Adhesion", body: "Bonds instantly to non-porous plastic surfaces." },
  { icon: Zap, title: "Fast Drying", body: "Optimized for high-speed flexographic and screen printing." },
  { icon: Droplets, title: "Rub & Scratch Resistant", body: "Labels and packaging stay intact through transit and handling." },
  { icon: Target, title: "Pantone Matching", body: "Bespoke colors mixed precisely to your brand spec." },
];

const TESTIMONIALS = [
  {
    quote:
      "Ultra Inks transformed our HDPE bottle line. Adhesion is rock-solid and the colors stay vibrant through the full supply chain — no more smudged labels coming back from retailers.",
    name: "Tendai M.",
    role: "Production Manager",
    company: "Packaging Converter, Harare",
    result: "0% label rejection over 6 months",
  },
  {
    quote:
      "Their Pantone matching is the most consistent I've worked with in Zimbabwe. We sent a corporate gold sample and every batch since has been spot-on. They're a true technical partner.",
    name: "Rumbi C.",
    role: "Brand Manager",
    company: "FMCG Brand",
    result: "Brand-perfect color, batch after batch",
  },
  {
    quote:
      "Fast-drying flexo inks that actually keep up with our press speeds. Switching to Ultra Inks cut our drying-related downtime dramatically and improved finish quality on PP film.",
    name: "Kuda N.",
    role: "Print Operations Lead",
    company: "Commercial Printer",
    result: "40% less press downtime",
  },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden ink-grain">
        <div className="absolute inset-x-0 top-0 cmyk-stripe h-1" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-16 md:grid-cols-12 md:px-8 md:pb-28 md:pt-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Aptitude Enterprises · Belvedere, Harare
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              High-performance inks. <span className="text-primary">Built for Zimbabwe's printers.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              We're more than a supplier — we're your technical partner. Specialist formulations for
              plastics, packaging and commercial print, with custom color matching to keep your brand
              vibrant, durable and unmistakable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5">
                <MessageCircle className="h-5 w-5" /> Get a Custom Quote
              </a>
              <Link to="/products" className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3.5 text-base font-semibold text-foreground hover:bg-muted">
                View Products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-wider text-muted-foreground">
              <span className="font-semibold text-foreground">Substrates:</span>
              {["HDPE", "LDPE", "PP", "PVC", "Commercial"].map((s) => (
                <span key={s} className="rounded-md border border-border px-2.5 py-1">{s}</span>
              ))}
            </div>
          </div>

          {/* Visual: stacked color chips */}
          <div className="md:col-span-5">
            <div className="relative mx-auto aspect-square max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-ink p-6 shadow-2xl shadow-black/20">
                <div className="grid h-full grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[var(--cyan-ink)]" />
                  <div className="rounded-xl bg-[var(--magenta-ink)]" />
                  <div className="rounded-xl bg-[var(--yellow-ink)]" />
                  <div className="rounded-xl bg-background" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-ink-foreground/70">
                  <span>C · M · Y · K</span>
                  <span>+ Custom</span>
                </div>
              </div>
              <div className="absolute -right-4 -top-4 rounded-2xl bg-primary px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-lg">
                Pantone matched
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight cards */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">What we do</p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">A complete ink program for industrial print.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map(({ to, icon: Icon, title, body }) => (
            <Link key={to} to={to} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Ultra Inks */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why Ultra Inks</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">Engineered for the realities of production.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6">
                <Icon className="h-7 w-7 text-primary" />
                <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Trusted on the press floor</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">What Zimbabwe's printers say.</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <span><span className="font-semibold text-foreground">Rated 4.9/5</span> by packaging &amp; commercial print clients</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              <Quote className="h-7 w-7 text-primary/30" aria-hidden />
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                "{t.quote}"
              </blockquote>
              <div className="mt-6 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t.result}
              </div>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-display text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role} · {t.company}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
