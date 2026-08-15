/**
 * Krawp wordmark logo — rendered as an SVG image from src-assets.
 * Pure transparent — no background fill. Scales with the className.
 */
export function KrawpLogo({ className }: { className?: string }) {
  return (
    <img
      src="/src-assets/krawp-logo.svg"
      alt="Krawp"
      className={`h-20 w-20 shrink-0 ${className ?? ""}`}
    />
  );
}
