import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTABand } from "@/components/CTABand";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Specialist Inks — Ultra Inks" },
      { name: "description", content: "CMYK process colors, vibrant solids and high-opacity industrial whites for plastics and commercial print." },
      { property: "og:title", content: "Products & Specialist Inks — Ultra Inks" },
      { property: "og:description", content: "Our full range of industrial printing inks tailored for high-speed production." },
    ],
  }),
  component: ProductsPage,
});

const CMYK = [
  { name: "Cyan", hex: "#00aeef", text: "text-white" },
  { name: "Magenta", hex: "#ec008c", text: "text-white" },
  { name: "Yellow", hex: "#fff200", text: "text-black" },
  { name: "Key (Black)", hex: "#0d0d0d", text: "text-white" },
];

const SOLIDS = [
  { name: "Deep Orange", hex: "#e8542a", text: "text-white" },
  { name: "Royal Blue", hex: "#1f3fa6", text: "text-white" },
  { name: "Forest Green", hex: "#1f6b3a", text: "text-white" },
  { name: "Bright Red", hex: "#e8332a", text: "text-white" },
];

function Swatch({ name, hex, text }: { name: string; hex: string; text: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border">
      <div className={`flex h-44 items-end p-5 ${text}`} style={{ backgroundColor: hex }}>
        <div>
          <div className="font-display text-xl font-bold">{name}</div>
          <div className="text-xs uppercase tracking-widest opacity-80">{hex}</div>
        </div>
      </div>
    </div>
  );
}

function ProductsPage() {
  return (
    <>
      <section className="border-b border-border bg-background ink-grain">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Products</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            A comprehensive range of industrial inks tailored for high-speed production and maximum shelf-impact.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            From standard process colors to specialized pigments, we stock the inks Zimbabwe's
            packaging and commercial printers reach for every day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <h2 className="font-display text-3xl font-bold">CMYK Basics</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">The four process colors that anchor every print job — formulated for clean overprint and crisp dot reproduction.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CMYK.map((c) => <Swatch key={c.name} {...c} />)}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <h2 className="font-display text-3xl font-bold">Vibrant Solids</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Deep, saturated spot colors for bold packaging, labels and point-of-sale impact.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLIDS.map((c) => <Swatch key={c.name} {...c} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">Industrial Whites</h2>
            <p className="mt-3 text-muted-foreground">
              High-opacity white inks engineered specifically for dark or transparent plastic
              substrates. Lay down a powerful base coat that lets overprinted colors pop with
              true brightness — essential for shrink sleeves, clear film and dark HDPE.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {["Maximum hiding power on transparent film", "Bright base layer for color overprint", "Stable on flexo and screen presses"].map((t) => (
                <li key={t} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />{t}</li>
              ))}
            </ul>
            <Link to="/custom-color" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Need a custom shade? <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-ink">
            <div className="absolute inset-6 rounded-2xl bg-background shadow-inner" />
            <div className="absolute bottom-8 left-8 right-8 font-display text-sm font-semibold uppercase tracking-widest text-ink-foreground/60">High-Opacity White · Industrial Grade</div>
          </div>
        </div>
      </section>

      <CTABand title="Need a color we haven't listed?" subtitle="We custom-mix to your Pantone reference or supplied sample." />
    </>
  );
}
