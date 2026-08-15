/**
 * Krawp wordmark logo — rendered as an SVG image from src-assets.
 * Pure transparent — no background fill. Accepts an optional custom src prop.
 * If no src is provided, falls back to the default src-assets logo.
 */
export function KrawpLogo({ src, className }: { src?: string; className?: string }) {
  const logoSrc = src || "/src-assets/krawp-logo.svg";
  return <img src={logoSrc} alt="Krawp" className={`h-20 w-20 shrink-0 ${className ?? ""}`} />;
}
