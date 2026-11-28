export interface ThemeTokens {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
}

export interface PaletteThemes {
  light: ThemeTokens;
  dark: ThemeTokens;
}

export interface Palette {
  id: string;
  name: string;
  description: string;

  /**
   * Legacy token property.
   * Always represents the Light theme for backward compatibility.
   */
  tokens: ThemeTokens;

  /**
   * Independent Light and Dark theme variants.
   * Optional so existing palettes remain compatible.
   */
  themes?: PaletteThemes;
}
