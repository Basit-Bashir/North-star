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
        "hp-blue": "#0096D6",
        "hp-navy": "#002D72",
        "hp-light-blue": "#E8F4FB",
        "hp-cyan": "#00B4D8",
        "hp-white": "#FFFFFF",
        "hp-dark": "#333333",
        "hp-gray": "#767676",
        "hp-light-gray": "#F5F5F5",
        "hp-success": "#2ECC71",
        "hp-warning": "#FF6B35",
      },
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        heading: ["'Space Grotesk'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hp-gradient": "linear-gradient(135deg, #0096D6 0%, #002D72 100%)",
        "hp-gradient-light": "linear-gradient(135deg, #E8F4FB 0%, #FFFFFF 100%)",
        "hp-gradient-cyan": "linear-gradient(135deg, #00B4D8 0%, #0096D6 100%)",
      },
      boxShadow: {
        "hp-sm": "0 2px 8px rgba(0, 150, 214, 0.08)",
        "hp-md": "0 4px 16px rgba(0, 150, 214, 0.12)",
        "hp-lg": "0 8px 32px rgba(0, 150, 214, 0.16)",
        "hp-xl": "0 16px 48px rgba(0, 45, 114, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "aurora": "aurora 60s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 150, 214, 0.4)" },
          "50%": { boxShadow: "0 0 20px 10px rgba(0, 150, 214, 0)" },
        },
        aurora: {
          from: { backgroundPosition: "50% 50%, 50% 50%" },
          to: { backgroundPosition: "350% 50%, 350% 50%" },
        },
      },
    },
  },
  plugins: [addVariablesForColors],
};

function addVariablesForColors({ addBase, theme }: any) {
  let allColors = theme("colors");
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config;
