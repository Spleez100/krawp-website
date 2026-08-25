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
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path fill="#00A0FF" d="M3 3L3 12L8.67 12Z" />
      <path fill="#00E67E" d="M3 12L3 21L8.67 12Z" />
      <path fill="#FFD500" d="M3 3L8.67 12L20 12Z" />
      <path fill="#FF3A44" d="M8.67 12L3 21L20 12Z" />
    </svg>
  );
}

type BadgeProps = {
  href: string | null;
  small: string;
  large: string;
  glyph: React.ReactNode;
  badgeLabel?: string;
};

function Badge({ href, small, large, glyph, badgeLabel }: BadgeProps) {
  const base =
    "inline-flex h-14 w-44 items-center gap-2.5 rounded-full bg-black px-4 text-white ring-1 ring-white/20 ring-inset transition-transform duration-500 hover:-translate-y-0.5";
  const label = `${small} ${large}`;

  const inner = (
    <>
      {glyph}
      <span className="flex min-w-0 flex-col text-left leading-none">
        <span className="text-[0.6rem] tracking-[0.12em] uppercase opacity-70">{small}</span>
        <span className="mt-0.5 text-[0.85rem] whitespace-nowrap">{large}</span>
        {badgeLabel && (
          <span className="mt-0.5 text-[0.55rem] font-semibold tracking-wider uppercase text-lime">
            {badgeLabel}
          </span>
        )}
      </span>
    </>
  );

  if (!href) {
    return (
      <span
        className={`${base} cursor-default opacity-60`}
        aria-label={`${label} - ${badgeLabel || "Coming Soon"}`}
        role="link"
        aria-disabled="true"
      >
        {inner}
      </span>
    );
  }

  return (
    <a href={href} className={base} aria-label={label}>
      {inner}
    </a>
  );
}

export function StoreBadges({ className, id }: { className?: string; id?: string }) {
  return (
    <div id={id} className={`flex flex-wrap items-center gap-2.5 ${className ?? ""}`}>
      <Badge
        href={storeLinks.appStore}
        small="Download on the"
        large="App Store"
        glyph={<AppleGlyph />}
        badgeLabel="Coming Soon"
      />
      <Badge
        href={storeLinks.googlePlay}
        small="Get it on"
        large="Google Play"
        glyph={<PlayGlyph />}
      />
    </div>
  );
}
