/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "hsl(var(--color-bg-primary))",
        surface: "hsl(var(--color-bg-surface))",
        elevated: "hsl(var(--color-bg-elevated))",
        border: "hsl(var(--color-border))",
        brand: {
          primary: "hsl(var(--color-brand-primary))",
          secondary: "hsl(var(--color-brand-secondary))",
        },
        text: {
          primary: "hsl(var(--color-text-primary))",
          secondary: "hsl(var(--color-text-secondary))",
          muted: "hsl(var(--color-text-muted))",
        },
        success: "hsl(var(--color-success))",
        danger: "hsl(var(--color-danger))",
        warning: "hsl(var(--color-warning))",
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
        xs: "var(--radius-xs)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        glow: "var(--shadow-glow)",
        button: "var(--shadow-button)",
      },
      backgroundImage: {
        'brand-gradient': "linear-gradient(135deg, hsl(var(--color-brand-primary)) 0%, hsl(var(--color-brand-secondary)) 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
        fadeUp: {
          from: { transform: "translateY(8px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
        shake: "shake 0.3s ease-in-out",
        "fade-up": "fadeUp 0.3s ease-out backwards",
      },
    },
  },
  plugins: [],
}
