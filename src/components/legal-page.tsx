import type { ReactNode } from "react";
import logo from "@/assets/vaultra-logo.png";

export const COMPANY = {
  brand: "Vaultra",
  legalName: "VAULTRA GOLD PRIVATE LIMITED",
  gstin: "24AAMCV3186B1ZC",
  addressLines: [
    "A 402, 403, Palladian,",
    "Prenatrith Derasar Chowk, Satelite,",
    "Ahmedabad, Gujarat - 380054",
  ],
  address:
    "A 402, 403, Palladian, Prenatrith Derasar Chowk, Satelite, Ahmedabad, Gujarat - 380054, India",
  phone: "+91 99748 64441",
  phoneHref: "tel:+919974864441",
  email: "Info@vaultragold.com",
  emailHref: "mailto:Info@vaultragold.com",
  jurisdiction: "Ahmedabad, Gujarat",
  effective: "3 December 2026",
};

export const LEGAL_LINKS = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refund", label: "Refund & Cancellation" },
  { href: "/shipping", label: "Shipping & Delivery" },
  { href: "/contact", label: "Contact Us" },
];

export function ContactBox() {
  return (
    <div className="mt-4 rounded-sm border border-border border-l-4 border-l-gold bg-card p-5 text-sm leading-relaxed text-emerald">
      <strong className="block">{COMPANY.legalName}</strong>
      {COMPANY.address}
      <br />
      GSTIN: {COMPANY.gstin}
      <br />
      Phone:{" "}
      <a href={COMPANY.phoneHref} className="underline hover:text-gold">
        {COMPANY.phone}
      </a>
      <br />
      E-mail:{" "}
      <a href={COMPANY.emailHref} className="underline hover:text-gold">
        {COMPANY.email}
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-emerald text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3 md:items-start">
        <div className="max-w-xs">
          <p className="font-display text-2xl tracking-[0.3em] text-ivory">VAULTRA</p>
          <p className="mt-4 text-xs leading-relaxed text-champagne/80">
            The modern vault for timeless gold. White-label digital gold infrastructure for
            jewellers. Formerly DIGI Gold white label App developer · Est. 2026.
          </p>
        </div>
        <div>
          <p className="text-[10px] tracked text-gold">Address</p>
          <address className="mt-3 not-italic text-xs leading-relaxed text-champagne/80">
            <strong className="block text-ivory">{COMPANY.legalName}</strong>
            {COMPANY.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-2 block">GSTIN: {COMPANY.gstin}</span>
          </address>
        </div>
        <div>
          <p className="text-[10px] tracked text-gold">Contact</p>
          <p className="mt-3 text-xs leading-relaxed text-champagne/80">
            <a href={COMPANY.phoneHref} className="text-ivory hover:text-gold">
              {COMPANY.phone}
            </a>
            <br />
            <a href={COMPANY.emailHref} className="hover:text-gold">
              {COMPANY.email}
            </a>
          </p>
          <div className="mt-6 grid grid-cols-2 gap-x-12 gap-y-2 text-xs text-champagne/80">
            <a href="/#how" className="hover:text-gold">
              How it works
            </a>
            <a href="/#platform" className="hover:text-gold">
              Platform
            </a>
            <a href="/#pricing" className="hover:text-gold">
              Pricing
            </a>
            <a href="/#faq" className="hover:text-gold">
              FAQ
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-6 pt-6 text-xs text-champagne/80">
          {LEGAL_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold">
              {l.label}
            </a>
          ))}
        </div>
        <p className="mx-auto max-w-6xl px-6 py-6 text-[10px] tracked text-champagne/60">
          © 2026 {COMPANY.legalName} · Gold prices are market linked · Investments carry risk
        </p>
      </div>
    </footer>
  );
}

export function LegalPage({
  title,
  current,
  children,
}: {
  title: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60 bg-background">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="/" aria-label="Vaultra home">
            <img src={logo} alt="Vaultra" className="h-20 w-auto object-contain md:h-24" />
          </a>
          <a
            href="/#demo"
            className="rounded-sm bg-primary px-5 py-2.5 text-[11px] tracked text-primary-foreground transition-colors hover:bg-forest"
          >
            Inquiry Now
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-14">
        <p className="text-[11px] tracked text-gold">{COMPANY.legalName}</p>
        <h1 className="mt-4 text-4xl leading-tight text-emerald md:text-5xl">{title}</h1>
        <p className="mt-3 text-xs text-muted-foreground">Effective {COMPANY.effective}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {LEGAL_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={l.href === current ? "page" : undefined}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                l.href === current
                  ? "border-emerald bg-emerald text-ivory"
                  : "border-border bg-card text-emerald hover:border-gold"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="mt-10 text-[15px] leading-relaxed text-foreground [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-emerald [&_li]:mt-1.5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_td]:border [&_td]:border-border [&_td]:p-3 [&_td]:align-top [&_th]:border [&_th]:border-border [&_th]:bg-card [&_th]:p-3 [&_th]:text-left [&_th]:align-top [&_th]:font-medium [&_table]:mt-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function legalHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Vaultra` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Vaultra` },
      { property: "og:description", content: description },
    ],
  };
}
