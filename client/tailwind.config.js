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
        // UConnect Core Palette
        background: {
          DEFAULT: "#050608",
          secondary: "#0B0F14",
        },
        surface: "#11161D",
        card: {
          DEFAULT: "#151B23",
          hover: "#1A222C",
          foreground: "#F8FAFC",
        },
        input: {
          DEFAULT: "#0F141B",
        },
        border: {
          DEFAULT: "#252C36",
          hover: "#343D49",
        },
        // Text tokens
        "text-primary": "#F8FAFC",
        "text-secondary": "#CBD5E1",
        "text-muted": "#94A3B8",
        "text-disabled": "#64748B",

        // Primary Brand (UConnect Red)
        primary: {
          DEFAULT: "#EF2B2D",
          hover: "#FF3B3D",
          active: "#C91F22",
          soft: "rgba(239, 43, 45, 0.12)",
          foreground: "#FFFFFF",
        },
        // Semantic Tokens
        success: {
          DEFAULT: "#22C55E",
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#F59E0B",
          foreground: "#FFFFFF",
        },
        error: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        info: {
          DEFAULT: "#3B82F6",
          foreground: "#FFFFFF",
        },
        // Selective Accent for Clubs / Events
        "event-accent": {
          DEFAULT: "#E8F23A",
          soft: "rgba(232, 242, 58, 0.15)",
        },
        // shadcn compat aliases
        ring: "#EF2B2D",
        foreground: "#F8FAFC",
        secondary: {
          DEFAULT: "#11161D",
          foreground: "#F8FAFC",
        },
        muted: {
          DEFAULT: "#151B23",
          foreground: "#94A3B8",
        },
        accent: {
          DEFAULT: "rgba(239, 43, 45, 0.12)",
          foreground: "#EF2B2D",
        },
        popover: {
          DEFAULT: "#11161D",
          foreground: "#F8FAFC",
        },
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius, 0.5rem)",
        md: "calc(var(--radius, 0.5rem) - 2px)",
        sm: "calc(var(--radius, 0.5rem) - 4px)",
      },
    },
  },
  plugins: [],
};
