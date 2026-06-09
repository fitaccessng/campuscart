/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
          light: "#DCF8C6",
          glow: "rgba(37, 211, 102, 0.15)"
        },
        saas: {
          purple: "#6366f1",
          slate: "#0f172a",
          muted: "#64748b",
          border: "rgba(241, 245, 249, 0.8)",
          darkBorder: "rgba(255, 255, 255, 0.08)"
        }
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: []
}
