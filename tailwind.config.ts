import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0B1F3A",
          800: "#102A43",
        },
        orange: {
          500: "#FF7A00",
          400: "#FF8C1A",
        },
      },
      borderRadius: {
        "2xl": "1rem",
      },
      boxShadow: {
        premium: "0 8px 24px rgba(11,31,58,0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;
