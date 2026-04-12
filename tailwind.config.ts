import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body: ["'Satoshi'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        lm: {
          bg:      "#F7F5F0",
          ink:     "#0E0E0E",
          accent:  "#E85D04",
          surface: "#EDECEA",
          border:  "#E0DDD8",
          muted:   "#787570",
          navy:    "#111827",
          green:   "#22C55E",
          white:   "#FFFFFF",
        },
      },
      borderRadius: {
        card: "14px",
        btn: "10px",
        pill: "9999px",
        sm: "6px",
        xl: "20px",
      },
      boxShadow: {
        card: "0 1px 4px rgba(0,0,0,0.05)",
        hover: "0 16px 40px rgba(0,0,0,0.09)",
        drawer: "0 4px 40px rgba(0,0,0,0.12)",
        dark: "0 20px 60px rgba(0,0,0,0.3)",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;