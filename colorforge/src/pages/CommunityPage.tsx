import { ArrowRight, Palette, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { palettes } from "../data/palettes";
import { useTheme } from "../context/useTheme";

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

export default function CommunityPage() {
  const { colorMode, toggleColorMode } = useTheme();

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
            className="flex items-center gap-5 text-sm"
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
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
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

      {/* Palette collection */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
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
              A curated collection to get your ideas flowing.
            </p>
          </div>

          <span
            className="rounded-full border px-3 py-1.5 text-xs"
            style={{
              borderColor: "var(--cf-border)",
              color: "var(--cf-muted-foreground)",
            }}
          >
            {palettes.length} palettes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {palettes.map((palette) => {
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
                </div>
              </article>
            );
          })}
        </div>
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
