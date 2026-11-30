import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      colors: {
        // Warm cream surfaces
        cream: {
          50: "#fbf8f1",
          100: "#f6f1e6",
          200: "#eee6d5",
          300: "#e3d7bf",
        },
        // Mustard / gold primary accent
        brand: {
          50: "#fbf6e7",
          100: "#f6e9c3",
          200: "#efd68f",
          300: "#e7bf55",
          400: "#dfae2b",
          500: "#cf9518",
          600: "#b57a12",
          700: "#8f5d13",
          800: "#6b4515",
          900: "#4f3413",
        },
        // Warm charcoal/grey text scale (overrides cool slate)
        slate: {
          50: "#faf8f4",
          100: "#f3efe7",
          200: "#e6dfd2",
          300: "#d3c9b7",
          400: "#a99b84",
          500: "#7e7160",
          600: "#615747",
          700: "#4a4237",
          800: "#322d26",
          900: "#1e1b17",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(60,50,30,0.05), 0 10px 30px -18px rgba(60,50,30,0.25)",
        lift: "0 2px 6px rgba(60,50,30,0.06), 0 22px 48px -22px rgba(181,122,18,0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;