import {
  ArrowRight,
  Palette,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { palettes } from "../data/palettes";
import { useTheme } from "../context/useTheme";

type PaletteFilter = "all" | "light" | "dark";
type SortOption = "featured" | "name-asc" | "name-desc";

function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 text-lg font-bold tracking-tight"
      aria-label="ColorForge home"
    >
      <span
        className="grid h-9 w-9 place-items-center rounded-xl"
        style={{
          backgroundColor: "var(--cf-primary)",
          color: "var(--cf-primary-foreground)",
        }}
      >
        <Palette size={19} />
      </span>
      ColorForge
    </Link>
  );
}

function getBackgroundTone(color: string): "light" | "dark" {
  const normalized = color.replace("#", "");

  if (!/^(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(normalized)) {
    return "light";
  }

  const hex =
    normalized.length === 3
      ? normalized
          .split("")
          .map((value) => value + value)
          .join("")
      : normalized;

  const channels = [0, 2, 4].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;

    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  const luminance =
    channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;

  return luminance >= 0.45 ? "light" : "dark";
}

export default function CommunityPage() {
  const navigate = useNavigate();
  const { colorMode, toggleColorMode, selectPalette } = useTheme();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<PaletteFilter>("all");
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const filteredPalettes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = palettes.filter((palette) => {
      const matchesSearch =
        !query ||
        palette.name.toLowerCase().includes(query) ||
        palette.description.toLowerCase().includes(query) ||
        palette.id.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "all" ||
        getBackgroundTone(palette.tokens.background) === activeFilter;

      return matchesSearch && matchesFilter;
    });

    if (sortOption === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortOption === "name-desc") {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }

    return filtered;
  }, [searchQuery, activeFilter, sortOption]);

  function handleUsePalette(palette: (typeof palettes)[number]) {
    selectPalette(palette);
    toast.success(`${palette.name} applied successfully`);
    navigate("/");
  }

  function clearFilters() {
    setSearchQuery("");
    setActiveFilter("all");
    setSortOption("featured");
  }

  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: "var(--cf-background)",
        color: "var(--cf-foreground)",
      }}
    >
      {/* Navigation */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          backgroundColor: "var(--cf-background)",
          borderColor: "var(--cf-border)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />

          <nav
            className="flex items-center gap-3 text-sm sm:gap-5"
            aria-label="Main navigation"
          >
            <Link
              to="/"
              className="hidden opacity-65 transition-opacity hover:opacity-100 sm:inline"
            >
              Home
            </Link>

            <span
              className="font-semibold"
              style={{ color: "var(--cf-primary)" }}
              aria-current="page"
            >
              Community
            </span>

            <button
              type="button"
              onClick={toggleColorMode}
              className="rounded-lg border px-3 py-2 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--cf-border)" }}
              aria-label={`Switch to ${colorMode === "light" ? "dark" : "light"} mode`}
            >
              {colorMode === "light" ? "Dark mode" : "Light mode"}
            </button>

            <Link
              to="/editor"
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: "var(--cf-primary)",
                color: "var(--cf-primary-foreground)",
              }}
            >
              Open editor
              <ArrowRight size={14} />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
        <div
          className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium"
          style={{
            borderColor: "var(--cf-border)",
            backgroundColor: "var(--cf-secondary)",
            color: "var(--cf-secondary-foreground)",
          }}
        >
          <Sparkles size={14} style={{ color: "var(--cf-primary)" }} />
          Color inspiration starts here
        </div>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Discover colors.
          <br />
          <span style={{ color: "var(--cf-primary)" }}>
            Find your inspiration.
          </span>
        </h1>

        <p
          className="mt-5 max-w-2xl text-sm leading-7 sm:text-base"
          style={{ color: "var(--cf-muted-foreground)" }}
        >
          Explore beautiful color palettes and discover new combinations for
          your next design. Find a starting point for your creativity.
        </p>
      </section>

      {/* Community palette collection */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        {/* Section heading */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--cf-primary)" }}
            >
              Explore
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Featured palettes
            </h2>

            <p
              className="mt-2 text-sm"
              style={{ color: "var(--cf-muted-foreground)" }}
            >
              Discover a palette that fits your next project.
            </p>
          </div>

          <span
            className="rounded-full border px-3 py-1.5 text-xs"
            style={{
              borderColor: "var(--cf-border)",
              color: "var(--cf-muted-foreground)",
            }}
          >
            {filteredPalettes.length} of {palettes.length} palettes
          </span>
        </div>

        {/* Search and sorting */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div
            className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border px-4"
            style={{
              backgroundColor: "var(--cf-background)",
              borderColor: "var(--cf-border)",
            }}
          >
            <Search
              size={17}
              className="shrink-0"
              style={{ color: "var(--cf-muted-foreground)" }}
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search palettes..."
              aria-label="Search palettes"
              className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:opacity-50"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded-md p-1 opacity-60 transition-opacity hover:opacity-100"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <label
            className="flex h-12 items-center gap-2 rounded-xl border px-3 sm:w-52"
            style={{
              borderColor: "var(--cf-border)",
              backgroundColor: "var(--cf-background)",
            }}
          >
            <SlidersHorizontal
              size={15}
              style={{ color: "var(--cf-muted-foreground)" }}
            />

            <span className="sr-only">Sort palettes</span>

            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as SortOption)
              }
              className="min-w-0 flex-1 bg-transparent text-xs font-medium outline-none"
              aria-label="Sort palettes"
            >
              <option value="featured">Featured</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </label>
        </div>

        {/* Filters */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          aria-label="Filter palettes by background tone"
        >
          {(
            [
              { value: "all", label: "All palettes" },
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ] as const
          ).map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={isActive}
                className="rounded-full border px-4 py-2 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: isActive
                    ? "var(--cf-primary)"
                    : "transparent",
                  color: isActive
                    ? "var(--cf-primary-foreground)"
                    : "var(--cf-muted-foreground)",
                  borderColor: isActive
                    ? "var(--cf-primary)"
                    : "var(--cf-border)",
                }}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Palette cards */}
        {filteredPalettes.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPalettes.map((palette) => {
              const {
                background,
                foreground,
                primary,
                secondary,
                accent,
                border,
                mutedForeground,
              } = palette.tokens;

              return (
                <article
                  key={palette.id}
                  className="group overflow-hidden rounded-2xl border transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    backgroundColor: background,
                    color: foreground,
                    borderColor: border,
                  }}
                >
                  <div className="p-3">
                    <div
                      className="flex h-36 overflow-hidden rounded-xl"
                      style={{ backgroundColor: secondary }}
                      aria-label={`${palette.name} color preview`}
                    >
                      {[background, secondary, primary, accent].map(
                        (color, index) => (
                          <div
                            key={`${palette.id}-${index}`}
                            className="flex-1 transition-transform duration-300 group-hover:scale-105"
                            style={{ backgroundColor: color }}
                          />
                        ),
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-bold">
                        {palette.name}
                      </h3>

                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: primary }}
                      />
                    </div>

                    <p
                      className="mt-2 min-h-10 text-xs leading-5"
                      style={{ color: mutedForeground }}
                    >
                      {palette.description}
                    </p>

                    <div
                      className="mt-4 flex items-center justify-between border-t pt-3"
                      style={{ borderColor: border }}
                    >
                      <span
                        className="text-[10px] font-medium uppercase tracking-wider"
                        style={{ color: mutedForeground }}
                      >
                        Color palette
                      </span>

                      <span
                        className="text-xs font-semibold"
                        style={{ color: primary }}
                      >
                        ColorForge
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUsePalette(palette)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-opacity hover:opacity-85"
                      style={{
                        backgroundColor: primary,
                        color: palette.tokens.primaryForeground,
                      }}
                    >
                      Use palette
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty state */
          <div
            className="flex min-h-72 flex-col items-center justify-center rounded-2xl border px-5 py-12 text-center"
            style={{
              borderColor: "var(--cf-border)",
              backgroundColor: "var(--cf-secondary)",
            }}
          >
            <div
              className="mb-4 grid h-12 w-12 place-items-center rounded-xl"
              style={{
                backgroundColor: "var(--cf-background)",
                color: "var(--cf-primary)",
              }}
            >
              <Search size={21} />
            </div>

            <h3 className="text-lg font-semibold">No palettes found</h3>

            <p
              className="mt-2 max-w-sm text-sm leading-6"
              style={{ color: "var(--cf-muted-foreground)" }}
            >
              We couldn't find any palettes matching your search. Try another
              name or clear your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg px-4 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor: "var(--cf-primary)",
                color: "var(--cf-primary-foreground)",
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer
        className="border-t px-5 py-7 sm:px-8"
        style={{ borderColor: "var(--cf-border)" }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <Brand />

          <p
            className="text-xs"
            style={{ color: "var(--cf-muted-foreground)" }}
          >
            Made for curious minds and colorful ideas.
          </p>
        </div>
      </footer>
    </main>
  );
}
