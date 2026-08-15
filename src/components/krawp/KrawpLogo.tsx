/**
 * Krawp wordmark logo — rendered as an image from src-assets.
 * The wordmark text has been replaced by the image asset.
 */
export function KrawpLogo({ className }: { className?: string }) {
  return (
    <img
      src="../../src-assets/krawp-logo.svg"
      alt="Krawp"
      className={`h-7 w-7 shrink-0 ${className ?? ""}`}
    />
  );
}
