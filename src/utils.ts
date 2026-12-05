// 2.99 → "2,99€" (European format, like the design)
export function formatPrice(amount: number): string {
  return amount.toFixed(2).replace(".", ",") + "€";
}

// Turns "capsulepink.jpg" into the full path of a file in public/assets.
// BASE_URL is "/Glowie-Website/" (set in vite.config.ts), so images
// work both locally and on GitHub Pages.
export function assetUrl(fileName: string): string {
  return `${import.meta.env.BASE_URL}assets/${fileName}`;
}
