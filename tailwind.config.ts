// FILE: tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "var(--c-midnight)",
        saffron: {
          DEFAULT: "var(--c-saffron)",
          dark: "var(--c-saffron-d)",
          bg: "var(--c-saffron-bg)",
          bd: "var(--c-saffron-bd)",
        },
        white: "var(--c-white)",
        bg: {
          DEFAULT: "var(--c-bg)",
          2: "var(--c-bg-2)",
        },
        text: {
          DEFAULT: "var(--c-text)",
          2: "var(--c-text-2)",
          3: "var(--c-text-3)",
        },
        border: {
          DEFAULT: "var(--c-border)",
          2: "var(--c-border-2)",
        },
        red: "var(--c-red)",
        green: "var(--c-green)",
        whatsapp: "var(--c-whatsapp)",
      },
      borderRadius: {
        sm: "var(--r-sm)",
        md: "var(--r-md)",
        lg: "var(--r-lg)",
        xl: "var(--r-xl)",
      },
      boxShadow: {
        xs: "var(--sh-xs)",
        sm: "var(--sh-sm)",
        md: "var(--sh-md)",
        accent: "var(--sh-accent)",
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;