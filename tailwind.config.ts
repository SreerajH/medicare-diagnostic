import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pine: "#0C4A45",
        "pine-deep": "#063A36",
        brass: "#C9962E",
        "brass-soft": "#E2C079",
        bone: "#FBF9F4",
        sage: "#E7EFEA",
        ink: "#22302E",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-source)", "system-ui", "sans-serif"],
        deva: ["var(--font-deva)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(12,74,69,0.05), 0 16px 34px -22px rgba(12,74,69,0.45)",
        lift: "0 2px 0 0 rgba(201,150,46,0.22), 0 22px 44px -24px rgba(12,74,69,0.5)",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
