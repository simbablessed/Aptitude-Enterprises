import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import { COMPANY } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="cmyk-stripe h-1 w-full" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">ULTRA INKS</div>
          <p className="mt-3 max-w-md text-sm text-ink-foreground/70">
            {COMPANY.legal}. Specialist supplier of high-performance printing inks for
            packaging, plastics and commercial print across Zimbabwe.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-foreground/60">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/products", "Products"],
              ["/plastics", "Plastics"],
              ["/custom-color", "Custom Color"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-ink-foreground/80 hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-foreground/60">
            Visit / Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/80">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" />{COMPANY.address}</li>
            {COMPANY.phones.map((p) => (
              <li key={p} className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-primary" />
                <a href={`tel:${p.replace(/\s+/g, "")}`} className="hover:text-primary">{p}</a>
              </li>
            ))}
            {COMPANY.emails.map((e) => (
              <li key={e} className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-primary" />
                <a href={`mailto:${e}`} className="break-all hover:text-primary">{e}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-ink-foreground/50 md:px-8">
          © {new Date().getFullYear()} {COMPANY.legal}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
