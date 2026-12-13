import type { Config } from "tailwindcss"

/*
 * Storefront design tokens. Hex values (not CSS variables) so opacity
 * modifiers like `bg-ink/80` work in Tailwind 3.
 *
 * Color roles: yellow `action` = anything clickable; `brand` (awning red)
 * = brand marks; `alert` = closed state and errors; `blue` = awning and
 * section accents; ink/paper/cream = text and surfaces.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A1230",
        paper: "#F3EFE6",
        cream: "#FFFDF9",
        line: "#D9D2C3",
        muted: "#4D5571",
        blue: { DEFAULT: "#1E3FA8", dark: "#17338F", soft: "#CDD9F6", wash: "#EAF0FC" },
        brand: "#9B3B35",
        action: { DEFAULT: "#FFD23F", hover: "#F2C21B", edge: "#D9A900" },
        alert: "#A3271F",
        ok: "#1F7A45",
        street: {
          facade: "#ECE6DA",
          cornice: "#D6CDBB",
          glass: "#3A4562",
          tower: "#DFE4EE",
          window: "#C9D1E1",
          walk: "#D8D1C3",
          curb: "#C4BCAC",
        },
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
}
export default config
