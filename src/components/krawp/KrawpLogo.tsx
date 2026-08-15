/**
 * Krawp wordmark logo — rendered as an image from src-assets.
 * The wordmark text has been replaced by the image asset.
 */
export function KrawpLogo({ className }: { className?: string }) {
  return (
    <img
      src="/src-assets/krawp-logo.svg"
      alt="Krawp"
      className={`h-16 w-16 shrink-0 rounded-3xl bg-white/20 border border-white/10 transition-transform duration-300 hover:scale-105 ${className ?? ""}`}
    />
  );
}
