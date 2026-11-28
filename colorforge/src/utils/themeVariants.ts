import type { Palette, PaletteThemes, ThemeTokens } from "../types";

import type { ColorMode } from "../context/theme-context";

export function createLegacyDarkTokens(lightTokens: ThemeTokens): ThemeTokens {
  return {
    background: "#171714",
    foreground: "#f5f3ed",
    primary: lightTokens.primary,
    primaryForeground: lightTokens.primaryForeground,
    secondary: "#23231f",
    secondaryForeground: "#f5f3ed",
    accent: lightTokens.accent,
    accentForeground: lightTokens.accentForeground,
    muted: "#2d2c27",
    mutedForeground: "#b8b4a9",
    border: "#414038",
  };
}

export function getPaletteThemes(palette: Palette): PaletteThemes {
  return {
    light: palette.themes?.light ?? palette.tokens,
    dark: palette.themes?.dark ?? createLegacyDarkTokens(palette.tokens),
  };
}

export function getThemeTokens(palette: Palette, mode: ColorMode): ThemeTokens {
  return getPaletteThemes(palette)[mode];
}

export function normalizePaletteThemes(palette: Palette): Palette {
  const themes = getPaletteThemes(palette);

  return {
    ...palette,
    tokens: { ...themes.light },
    themes: {
      light: { ...themes.light },
      dark: { ...themes.dark },
    },
  };
}

export function updatePaletteThemeTokens(
  palette: Palette,
  mode: ColorMode,
  nextTokens: ThemeTokens,
): Palette {
  const currentThemes = getPaletteThemes(palette);

  const themes: PaletteThemes = {
    ...currentThemes,
    [mode]: { ...nextTokens },
  };

  return {
    ...palette,

    // Keep the legacy property synchronized with Light.
    tokens: { ...themes.light },

    themes,
  };
}
