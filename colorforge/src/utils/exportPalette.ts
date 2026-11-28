import type { Palette } from "../types";
import type { FontFamily } from "../context/theme-context";
import { normalizePaletteThemes } from "./themeVariants";

export function exportPaletteAsJson(palette: Palette): void {
  const normalizedPalette = normalizePaletteThemes(palette);

  const content = JSON.stringify(
    {
      ...normalizedPalette,
      exportedAt: new Date().toISOString(),
    },
    null,
    2,
  );

  const blob = new Blob([content], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = palette.name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  link.href = url;
  link.download = `${safeName || "colorforge-palette"}.json`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

export function generatePaletteCss(
  palette: Palette,
  borderRadius: number,
  fontFamily: FontFamily,
): string {
  const normalizedPalette = normalizePaletteThemes(palette);
  const lightTokens = normalizedPalette.themes!.light;
  const darkTokens = normalizedPalette.themes!.dark;

  const lightVariables = {
    "--cf-background": lightTokens.background,
    "--cf-foreground": lightTokens.foreground,
    "--cf-primary": lightTokens.primary,
    "--cf-primary-foreground": lightTokens.primaryForeground,
    "--cf-secondary": lightTokens.secondary,
    "--cf-secondary-foreground": lightTokens.secondaryForeground,
    "--cf-accent": lightTokens.accent,
    "--cf-accent-foreground": lightTokens.accentForeground,
    "--cf-muted": lightTokens.muted,
    "--cf-muted-foreground": lightTokens.mutedForeground,
    "--cf-border": lightTokens.border,
  };

  const darkVariables = {
    "--cf-background": darkTokens.background,
    "--cf-foreground": darkTokens.foreground,
    "--cf-primary": darkTokens.primary,
    "--cf-primary-foreground": darkTokens.primaryForeground,
    "--cf-secondary": darkTokens.secondary,
    "--cf-secondary-foreground": darkTokens.secondaryForeground,
    "--cf-accent": darkTokens.accent,
    "--cf-accent-foreground": darkTokens.accentForeground,
    "--cf-muted": darkTokens.muted,
    "--cf-muted-foreground": darkTokens.mutedForeground,
    "--cf-border": darkTokens.border,
  };

  function formatVariables(variables: Record<string, string>): string {
    return Object.entries(variables)
      .map(([property, value]) => `  ${property}: ${value};`)
      .join("\n");
  }

  return `/*
 * ${palette.name} — ColorForge Theme
 * Generated with ColorForge
 */

:root {
  --cf-radius: ${borderRadius}px;
  --cf-font-family: ${fontFamily};
}

:root,
:root[data-color-mode="light"] {
${formatVariables(lightVariables)}
  color-scheme: light;
}

:root[data-color-mode="dark"] {
${formatVariables(darkVariables)}
  color-scheme: dark;
}

body {
  font-family: var(--cf-font-family);
}
`;
}

export function exportPaletteAsCss(css: string, paletteName: string): void {
  const safeName = paletteName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const blob = new Blob([css], {
    type: "text/css;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${safeName || "colorforge-theme"}.css`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
