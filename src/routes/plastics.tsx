import { createFileRoute } from "@tanstack/react-router";
import { Shield, Zap, Droplets } from "lucide-react";
import { CTABand } from "@/components/CTABand";

export const Route = createFileRoute("/plastics")({
  head: () => ({
    meta: [
      { title: "Printing on Plastics — Ultra Inks Specialist Formulas" },
      { name: "description", content: "Substrate-tuned inks for HDPE, LDPE, PP and PVC. Superior adhesion, fast drying and rub-resistance." },
      { property: "og:title", content: "Printing on Plastics — Ultra Inks" },
      { property: "og:description", content: "Specialist plastic-printing inks engineered for non-porous surfaces." },
    ],
  }),
  component: PlasticsPage,
});

const FEATURES = [
  { icon: Shield, title: "Superior Adhesion", body: "Our resin systems bond instantly to non-porous plastic surfaces, eliminating peel and lift on flexible film and rigid containers alike." },
  { icon: Zap, title: "Fast Drying", body: "Optimized cure speed for high-speed flexographic and screen printing — keep your line running without dry-back issues." },
  { icon: Droplets, title: "Rub & Scratch Resistance", body: "Finished prints survive transit, stacking, refrigeration and consumer handling with vibrant colors intact." },
];

const SUBSTRATES = [
  { code: "HDPE", note: "Bottles, jerry cans, crates" },
  { code: "LDPE", note: "Flexible film, shrink wrap, bags" },
  { code: "PP", note: "Tubs, lids, woven sacks" },
  { code: "PVC", note: "Labels, banners, shrink sleeves" },
];

function PlasticsPage() {
  return (
    <>
      <section className="border-b border-border ink-grain">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Specialization</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Printing on plastic is a chemistry problem. We solve it.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Plastics are non-porous, low-energy and unforgiving. Standard inks peel and fade. Our
            specialized formulas are engineered for the substrates your customers actually print on.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Substrate compatibility</h2>
          <p className="mt-3 max-w-2xl text-ink-foreground/70">Tested formulations across the plastic substrates most common in Zimbabwe's packaging industry.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUBSTRATES.map((s) => (
              <div key={s.code} className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/[0.04] p-6">
                <div className="font-display text-3xl font-bold text-primary">{s.code}</div>
                <p className="mt-2 text-sm text-ink-foreground/70">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Tell us what you're printing on." subtitle="Send a sample of your substrate and we'll recommend the right formulation." />
    </>
  );
}
