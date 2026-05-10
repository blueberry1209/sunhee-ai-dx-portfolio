import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./data/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        muted: "#5D6678",
        line: "#E5E9F0",
        sage: "#4F8B74",
        ocean: "#2F6F9F",
        warm: "#C78245",
        cloud: "#F7F8FA"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
