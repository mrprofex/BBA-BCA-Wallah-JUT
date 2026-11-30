import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      colors: {
        // Refined warm neutral surfaces
        cream: {
          50: "#fbf9f5",
          100: "#f5f1ea",
          200: "#eae3d7",
          300: "#dcd2c0",
        },
        // Muted gold primary accent
        brand: {
          50: "#fbf7ea",
          100: "#f4e8c6",
          200: "#ecd493",
          300: "#e2bd5c",
          400: "#cf9f33",
          500: "#bd8620",
          600: "#a06c16",
          700: "#7d5314",
          800: "#5c3d12",
          900: "#3f2a0e",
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
        soft: "0 1px 2px rgba(40,34,24,0.04), 0 12px 32px -20px rgba(40,34,24,0.22)",
        lift: "0 2px 4px rgba(40,34,24,0.05), 0 18px 40px -24px rgba(160,108,22,0.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;