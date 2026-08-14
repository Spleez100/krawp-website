import { storeLinks } from "@/config/site";

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="currentColor">
      <path d="M16.3 12.9c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.9-1.1 2.6-2.1.5-.7.8-1.4 1-2.2-.1 0-2.1-.8-2.1-3.3zM14.4 5.9c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="currentColor">
      <path d="M4 3.2c0-.5.5-.9 1-.6l12.3 7.2c.5.3.5 1 0 1.3L5 18.4c-.5.3-1-.1-1-.6V3.2z" opacity=".95" />
      <path d="M4 20.8V18l9.2-5.4 2.5 1.5-10.7 6.3c-.5.3-1-.1-1-.6z" opacity=".7" />
    </svg>
  );
}

type BadgeProps = {
  href: string | null;
  small: string;
  large: string;
  glyph: React.ReactNode;
  variant?: "dark" | "light";
};

function Badge({ href, small, large, glyph, variant = "dark" }: BadgeProps) {
  const base =
    "inline-flex items-center gap-2.5 rounded-full px-4 py-2 transition-transform duration-500 hover:-translate-y-0.5";
  const skin =
    variant === "dark"
      ? "bg-forest text-primary-foreground"
      : "bg-card text-forest shadow-pill";
  const label = `${small} ${large}`;

  const inner = (
    <>
      {glyph}
      <span className="flex min-w-0 flex-col text-left leading-none">
        <span className="text-[0.6rem] tracking-[0.12em] uppercase opacity-70">{small}</span>
        <span className="mt-0.5 text-[0.85rem] whitespace-nowrap">{large}</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span
        className={`${base} ${skin} cursor-default`}
        aria-label={label}
        role="link"
        aria-disabled="true"
      >
        {inner}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${skin}`}
      aria-label={label}
    >
      {inner}
    </a>
  );
}

export function StoreBadges({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className ?? ""}`}>
      <Badge
        href={storeLinks.appStore}
        small="Download on the"
        large="App Store"
        glyph={<AppleGlyph />}
        variant={variant}
      />
      <Badge
        href={storeLinks.googlePlay}
        small="Get it on"
        large="Google Play"
        glyph={<PlayGlyph />}
        variant={variant}
      />
    </div>
  );
}
