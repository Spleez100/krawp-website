import { useEffect, useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { KrawpLogo } from "./KrawpLogo";

const homeLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Success Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "/blog" },
  { label: "Partnerships", href: "/partnerships" },
];

const partnershipsLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#big-idea" },
  { label: "Product", href: "#product" },
  { label: "Impact", href: "#impact" },
  { label: "Resources", href: "#faq" },
  { label: "Blog", href: "/blog" },
  { label: "Partnerships", href: "/partnerships", active: true },
];

type NavProps = {
  variant?: "home" | "partnerships";
};

export function Nav({ variant = "home" }: NavProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(variant === "home" ? "#home" : "#big-idea");
  const headerRef = useRef<HTMLDivElement | null>(null);

  const links = variant === "partnerships" ? partnershipsLinks : homeLinks;

  useEffect(() => {
    if (variant === "partnerships") return;

    const ids = links
      .map((l) => l.href)
      .filter((h) => h.startsWith("#"))
      .map((h) => h.slice(1));
    if (ids.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const hit = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(`#${hit.target.id}`);
      },
      { threshold: [0.1, 0.3, 0.5], rootMargin: "-10% 0px -10% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [links, variant]);

  const isActive = (href: string) => {
    if (variant === "partnerships") return href === "/partnerships";
    return active === href;
  };

  return (
    <header
      className="absolute inset-x-0 top-0 z-50 px-4 pt-5 sm:px-8 sm:pt-7"
      ref={headerRef}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <a href="/" className="inline-flex items-center gap-3">
          <KrawpLogo src="/src-assets/header-logo-white.svg" className="h-20 w-20" />
        </a>

        <nav className="hidden items-center gap-1 rounded-full bg-card/75 p-1.5 shadow-pill backdrop-blur-md lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-[0.8rem] transition-colors duration-500 ${
                isActive(l.href)
                  ? "bg-forest text-primary-foreground"
                  : "text-forest/70 hover:text-forest"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={variant === "partnerships" ? "#apply" : "#get-app"}
            className="hidden rounded-full bg-lime px-5 py-2 text-[0.75rem] font-medium tracking-wide text-lime-foreground transition-transform duration-500 hover:-translate-y-0.5 sm:inline-flex"
          >
            Get the App
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card/80 text-forest shadow-pill backdrop-blur-md lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mt-3 rounded-2xl bg-card/95 p-4 shadow-pill backdrop-blur-md lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-full px-4 py-2.5 text-[0.85rem] transition-colors duration-500 ${
                isActive(l.href)
                  ? "bg-forest text-primary-foreground"
                  : "text-forest/70 hover:text-forest"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={variant === "partnerships" ? "#apply" : "#get-app"}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-lime px-4 py-2.5 text-center text-[0.85rem] font-medium text-lime-foreground"
          >
            Get the App
          </a>
        </nav>
      )}
    </header>
  );
}
