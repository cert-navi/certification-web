import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#20324a",
        mist: "#e7eef8",
        line: "#b9cae2",
        surface: "#f7fbff",
        accent: "#0f6cbd",
        accentSoft: "#d6e9fb",
        success: "#1d8348",
        warning: "#b9770e"
      },
      boxShadow: {
        panel: "0 18px 48px rgba(26, 52, 92, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
