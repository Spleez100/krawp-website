import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { KrawpLogo } from "./KrawpLogo";
import { StoreBadges } from "./StoreBadges";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#solutions" },
  { label: "Success Stories", href: "#stories" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(`#${hit.target.id}`);
      },
      { threshold: [0.25, 0.5], rootMargin: "-20% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-5 sm:px-8 sm:pt-7">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <a
          href="#home"
          className="inline-flex shrink-0 items-center rounded-full bg-card/80 px-4 py-2 text-forest shadow-pill backdrop-blur-md transition-opacity hover:opacity-80"
        >
          <KrawpLogo />
        </a>

        <nav className="hidden items-center gap-1 rounded-full bg-card/75 p-1.5 shadow-pill backdrop-blur-md lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-[0.8rem] transition-colors duration-500 ${
                active === l.href
                  ? "bg-forest text-primary-foreground"
                  : "text-forest/70 hover:text-forest"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <StoreBadges variant="light" className="hidden xl:flex" />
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
        <div className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl bg-card/95 p-3 shadow-lift backdrop-blur-md lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm text-forest transition-colors hover:bg-mist"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <StoreBadges className="p-1" />
        </div>
      )}
    </header>
  );
}
