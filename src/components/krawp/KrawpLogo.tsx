/**
 * Krawp wordmark + leaf glyph. Replace this SVG to rebrand.
 */
export function KrawpLogo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg
        viewBox="0 0 32 32"
        role="img"
        aria-label="Krawp"
        className="h-7 w-7 shrink-0"
        fill="none"
      >
        <rect width="32" height="32" rx="10" fill="currentColor" opacity="0.12" />
        <path
          d="M16 25V13.5C16 9.9 18.9 7 22.5 7H25v2.5C25 13.1 22.1 16 18.5 16H16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 20.5h-1.5C11.5 20.5 9 18 9 15v-2h1.5c3 0 5.5 2.5 5.5 5.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span className="text-[1.05rem] font-medium tracking-tight">Krawp</span>
      )}
    </span>
  );
}
