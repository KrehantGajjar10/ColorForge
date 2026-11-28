import type { Palette, PaletteThemes, ThemeTokens } from "../types";

export const themeTokenKeys: (keyof ThemeTokens)[] = [
  "background",
  "foreground",
  "primary",
  "primaryForeground",
  "secondary",
  "secondaryForeground",
  "accent",
  "accentForeground",
  "muted",
  "mutedForeground",
  "border",
];

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isValidThemeTokens(value: unknown): value is ThemeTokens {
  if (!isRecord(value)) {
    return false;
  }

  return themeTokenKeys.every(
    (key) =>
      typeof value[key] === "string" &&
      /^#[0-9a-fA-F]{6}$/.test(value[key] as string),
  );
}

export function isValidPaletteThemes(value: unknown): value is PaletteThemes {
  if (!isRecord(value)) {
    return false;
  }

  return isValidThemeTokens(value.light) && isValidThemeTokens(value.dark);
}

export function isValidPalette(value: unknown): value is Palette {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    typeof value.name !== "string" ||
    typeof value.description !== "string" ||
    !isValidThemeTokens(value.tokens)
  ) {
    return false;
  }

  // Legacy palettes without themes remain valid.
  if (value.themes === undefined) {
    return true;
  }

  return isValidPaletteThemes(value.themes);
}
