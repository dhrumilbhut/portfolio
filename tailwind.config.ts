import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

// Monochrome framed theme. Every color is a CSS variable (RGB channels) defined
// in globals.css, so the light/dark toggle only swaps variables and Tailwind
// opacity modifiers (e.g. text-muted/70) keep working.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: v("background"), // page
        surface: v("surface"), // outer card frame
        "surface-2": v("surface-2"), // pills, buttons, raised chips
        border: v("border"),
        foreground: v("foreground"),
        muted: {
          DEFAULT: v("muted"),
          foreground: v("muted"),
        },
        faint: v("faint"), // dot grids, stripes, the quietest metadata
        // Aliases still used by the blog/MDX and code block styles.
        accent: {
          DEFAULT: v("foreground"),
          light: v("foreground"),
          foreground: v("background"),
        },
        meta: v("muted"),
        card: {
          DEFAULT: v("surface"),
          foreground: v("foreground"),
        },
        secondary: {
          DEFAULT: v("surface-2"),
          foreground: v("muted"),
        },
        input: v("border"),
        ring: v("foreground"),
      },
      maxWidth: {
        column: "768px",
      },
    },
  },
  plugins: [],
};

export default config;
