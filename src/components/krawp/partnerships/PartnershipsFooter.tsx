import { KrawpLogo } from "../KrawpLogo";

const navColumns = [
  {
    title: "Product",
    items: [
      { label: "Crop Health", href: "/#solutions" },
      { label: "Weather", href: "/#solutions" },
      { label: "Farm Diary", href: "/#solutions" },
      { label: "Farm Assistant", href: "/#solutions" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/#about" },
      { label: "Impact", href: "#impact" },
      { label: "Partnerships", href: "/partnerships" },
      { label: "Contact", href: "mailto:partnerships@krawp.com" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "FAQ", href: "#faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const socialLinks = [
  { label: "X / Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
];

export function PartnershipsFooter() {
  return (
    <footer className="bg-card px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <span className="inline-flex text-forest">
              <KrawpLogo className="h-16 w-16" />
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Building technology for a more connected agricultural future.
            </p>
            <div className="mt-5 flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-forest"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {navColumns.map((c) => (
              <div key={c.title}>
                <h3 className="text-[0.8rem] text-forest">{c.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.items.map((it) => (
                    <li key={it.label}>
                      <a
                        href={it.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-forest"
                      >
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-5">
          <p className="min-w-0 truncate text-xs text-muted-foreground">
            © 2026 Krawp. All rights reserved.
          </p>
          <a
            href="mailto:partnerships@krawp.com"
            className="shrink-0 text-xs text-muted-foreground transition-colors hover:text-forest"
          >
            partnerships@krawp.com
          </a>
        </div>
      </div>
    </footer>
  );
}
