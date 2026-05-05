import { createFileRoute } from "@tanstack/react-router";
import { CTABand } from "@/components/CTABand";

export const Route = createFileRoute("/custom-color")({
  head: () => ({
    meta: [
      { title: "Custom Color Matching — Bespoke Inks by Ultra Inks" },
      { name: "description", content: "Precision Pantone-matched custom inks. Send a sample or reference; we mix to your exact spec." },
      { property: "og:title", content: "Custom Color Matching — Ultra Inks" },
      { property: "og:description", content: "Bespoke ink mixing for consistent brand color, batch after batch." },
    ],
  }),
  component: CustomColorPage,
});

const STEPS = [
  { n: "01", title: "Send a sample or Pantone reference", body: "Drop off a printed sample, supply a Pantone code, or send us a digital reference via WhatsApp or email." },
  { n: "02", title: "We mix and proof", body: "Our color technicians formulate, draw down on your substrate, and verify against your reference under controlled lighting." },
  { n: "03", title: "Consistent batches, every time", body: "Once approved, the formula is locked in. Re-orders ship matched to spec — no drift, no surprises." },
];

const EXAMPLES = [
  { name: "Corporate Gold", hex: "#c9a84c" },
  { name: "Brand Red", hex: "#c8102e" },
  { name: "Soft Mint Pastel", hex: "#b6e3c6" },
  { name: "Royal Purple", hex: "#5e2a84" },
  { name: "Powder Blue", hex: "#bcdcec" },
  { name: "Burnt Orange", hex: "#cf5c1a" },
];

function CustomColorPage() {
  return (
    <>
      <section className="border-b border-border ink-grain">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Custom Color</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Bespoke inks. <span className="text-primary">Precision matched.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Don't see the exact shade you need? We specialize in custom-made colors — matching any
            sample or Pantone reference so your brand identity stays consistent across every batch.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <h2 className="font-display text-3xl font-bold md:text-4xl">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="relative rounded-2xl border border-border bg-card p-7">
              <div className="font-display text-5xl font-bold text-primary/20">{s.n}</div>
              <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="font-display text-3xl font-bold">Recently mixed</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">A small sample of bespoke colors we've formulated for Zimbabwean brands.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {EXAMPLES.map((c) => (
              <div key={c.name} className="overflow-hidden rounded-xl border border-border">
                <div className="h-28" style={{ backgroundColor: c.hex }} />
                <div className="bg-card p-3">
                  <div className="text-sm font-semibold">{c.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Have a Pantone code or a printed sample?" subtitle="Send it through and we'll come back with a matched draw-down." />
    </>
  );
}
