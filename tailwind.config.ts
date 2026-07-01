import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        muted: "#64748b",
        line: "#E5E7EB",
        surface: "#FFFFFF",
        wash: "#F8FAFC",
        signal: "#16A34A",
        cobalt: "#2563eb",
        accent: "#4F46E5",
        amber: "#F59E0B",
        rose: "#DC2626"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)",
        premium: "0 20px 60px rgba(15, 23, 42, 0.10)",
        lift: "0 18px 35px rgba(37, 99, 235, 0.12)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
