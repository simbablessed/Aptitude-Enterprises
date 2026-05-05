import { MessageCircle, Phone } from "lucide-react";
import { COMPANY, whatsappLink } from "@/lib/contact";

export function CTABand({
  title = "Ready to print bolder, brighter, longer-lasting?",
  subtitle = "Talk to our ink specialists today and get a quote tailored to your substrate, run size and color targets.",
}: { title?: string; subtitle?: string }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
            <p className="mt-3 max-w-lg text-ink-foreground/70">{subtitle}</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" /> Get a Custom Quote – WhatsApp Us
            </a>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-foreground/70 md:justify-end">
              {COMPANY.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                  <Phone className="h-3.5 w-3.5" /> {p}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
