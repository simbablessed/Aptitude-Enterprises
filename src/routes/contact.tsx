import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { COMPANY, whatsappLink } from "@/lib/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ultra Inks — Get a Quote" },
      { name: "description", content: "Contact Ultra Inks for a custom printing-ink quote. Visit our Belvedere warehouse, call our experts, or message us on WhatsApp." },
      { property: "og:title", content: "Contact Ultra Inks" },
      { property: "og:description", content: "Get a tailored quote for your printing-ink needs." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", substrate: "", color: "", message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Quote request from ${form.name || "website visitor"}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Substrate: ${form.substrate}`,
      `Color / Pantone: ${form.color}`,
      "",
      "Message:",
      form.message,
    ].join("\n");
    window.location.href =
      `mailto:${COMPANY.emails.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <>
      <section className="border-b border-border ink-grain">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Talk to our ink experts.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Whether you need a stock color, a Pantone match, or specialist advice on a tricky
            substrate — we're a phone call (or WhatsApp message) away.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <div>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--whatsapp)] p-6 text-white shadow-lg transition-transform hover:-translate-y-0.5">
              <div>
                <div className="font-display text-2xl font-bold">Fastest response: WhatsApp</div>
                <div className="text-sm text-white/80">Send a sample photo or Pantone code and we'll quote.</div>
              </div>
              <MessageCircle className="h-10 w-10 shrink-0" />
            </a>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold">Visit our warehouse</div>
                  <div className="text-sm text-muted-foreground">{COMPANY.address}</div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold">Call our experts</div>
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {COMPANY.phones.map((p) => (
                      <li key={p}>
                        <a href={`tel:${p.replace(/\s+/g, "")}`} className="text-muted-foreground hover:text-primary">{p}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold">Email us for a quote</div>
                  <ul className="mt-1 space-y-0.5 text-sm">
                    {COMPANY.emails.map((e) => (
                      <li key={e}>
                        <a href={`mailto:${e}`} className="break-all text-muted-foreground hover:text-primary">{e}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Ultra Inks location"
                src="https://www.google.com/maps?q=15+Edmonds+Avenue,+Belvedere,+Harare,+Zimbabwe&output=embed"
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
            <h2 className="font-display text-2xl font-bold">Request a quote</h2>
            <p className="mt-1 text-sm text-muted-foreground">We'll get back to you within one business day.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" required value={form.name} onChange={set("name")} />
              <Field label="Company" value={form.company} onChange={set("company")} />
              <Field label="Email" type="email" required value={form.email} onChange={set("email")} />
              <Field label="Phone" type="tel" value={form.phone} onChange={set("phone")} />
              <Field label="Substrate (HDPE, PVC...)" value={form.substrate} onChange={set("substrate")} />
              <Field label="Color / Pantone ref" value={form.color} onChange={set("color")} />
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-medium">Message</span>
              <textarea
                value={form.message}
                onChange={set("message")}
                rows={5}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="Tell us about your project — quantities, deadlines, print method..."
              />
            </label>

            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Send quote request
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">Opens in your email app, addressed to our team.</p>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, required, type = "text", value, onChange }: {
  label: string; required?: boolean; type?: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}{required && <span className="text-primary"> *</span>}</span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
