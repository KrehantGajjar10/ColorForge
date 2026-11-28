import type { Palette } from "../types";
import { normalizePaletteThemes } from "./themeVariants";

export function createPaletteShareUrl(palette: Palette): string {
  const url = new URL("/editor", window.location.origin);
  const normalizedPalette = normalizePaletteThemes(palette);

  const sharedPalette = {
    id: normalizedPalette.id,
    name: normalizedPalette.name,
    description: normalizedPalette.description,
    tokens: { ...normalizedPalette.themes!.light },
    themes: {
      light: { ...normalizedPalette.themes!.light },
      dark: { ...normalizedPalette.themes!.dark },
    },
  };

  url.hash = new URLSearchParams({
    palette: JSON.stringify(sharedPalette),
  }).toString();

  return url.toString();
}
