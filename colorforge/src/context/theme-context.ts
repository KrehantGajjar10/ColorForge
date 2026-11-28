import { createContext } from "react";
import type { CSSProperties } from "react";
import type { Palette, ThemeTokens } from "../types";

export type ColorMode = "light" | "dark";

export const fontFamilies = [
  {
    label: "Inter",
    value: "Inter, ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "Geist",
    value: "Geist, ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "System",
    value: "ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: "Arial",
    value: "Arial, Helvetica, sans-serif",
  },
  {
    label: "Georgia",
    value: "Georgia, serif",
  },
  {
    label: "Monospace",
    value: "ui-monospace, SFMono-Regular, Consolas, monospace",
  },
] as const;

export type FontFamily = (typeof fontFamilies)[number]["value"];

export interface ThemeContextValue {
  palette: Palette;
  colorMode: ColorMode;
  fontFamily: FontFamily;
  borderRadius: number;
  setFontFamily: (fontFamily: FontFamily) => void;
  setBorderRadius: (radius: number) => void;
  toggleColorMode: () => void;
  selectPalette: (palette: Palette) => void;
  selectPaletteById: (id: string) => void;
  updatePalette: (palette: Palette) => void;
  updateToken: (key: keyof ThemeTokens, value: string) => void;
  resetPalette: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function createThemeVariables(
  tokens: ThemeTokens,
  mode: ColorMode = "light",
  borderRadius = 12,
): CSSProperties {
  return {
    colorScheme: mode,

    "--cf-background": tokens.background,
    "--cf-foreground": tokens.foreground,

    "--cf-primary": tokens.primary,
    "--cf-primary-foreground": tokens.primaryForeground,

    "--cf-secondary": tokens.secondary,
    "--cf-secondary-foreground": tokens.secondaryForeground,

    "--cf-accent": tokens.accent,
    "--cf-accent-foreground": tokens.accentForeground,

    "--cf-muted": tokens.muted,
    "--cf-muted-foreground": tokens.mutedForeground,

    "--cf-border": tokens.border,
    "--cf-radius": `${borderRadius}px`,
  } as CSSProperties;
}
