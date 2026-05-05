import { createFileRoute } from "@tanstack/react-router";
import { CTABand } from "@/components/CTABand";
import { COMPANY } from "@/lib/contact";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ultra Inks — Aptitude Enterprises, Harare" },
      { name: "description", content: "Aptitude Enterprises (T/A Ultra Inks) is a leading specialist in printing inks based in Belvedere, Harare. Technical partners to Zimbabwe's print industry." },
      { property: "og:title", content: "About Ultra Inks" },
      { property: "og:description", content: "Technical partners to Zimbabwe's packaging and printing industry." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Technical Expertise", body: "Deep knowledge of substrate chemistry, especially the challenges of printing on plastics." },
  { title: "Color Consistency", body: "Pantone-grade matching and locked-in formulas for repeatable results across batches." },
  { title: "Reliability", body: "A locally-stocked supplier you can call, visit and depend on for production runs." },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border ink-grain">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">About</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
            More than a supplier. <span className="text-primary">A technical partner.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            {COMPANY.legal} is a leading specialist in the supply and distribution of high-performance
            printing inks in Zimbabwe. From our base in Belvedere, Harare, we work hand-in-hand with
            packaging converters and commercial printers to solve real production challenges.
          </p>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            With a deep understanding of substrate chemistry, we specialize in durable, high-adhesion
            inks designed specifically for plastics — HDPE, LDPE, PP and PVC — as well as general
            commercial surfaces. Our mission is simple: keep your branding vibrant, durable and
            unmistakably professional.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <h2 className="font-display text-3xl font-bold md:text-4xl">What we stand for</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="h-1 w-10 rounded-full bg-primary" />
              <h3 className="mt-5 font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold">Visit our warehouse</h2>
            <p className="mt-3 text-muted-foreground">{COMPANY.address}</p>
            <p className="mt-2 text-sm text-muted-foreground">Drop by to discuss your requirements, see samples, or pick up stock.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title="Ultra Inks location"
              src="https://www.google.com/maps?q=15+Edmonds+Avenue,+Belvedere,+Harare,+Zimbabwe&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
