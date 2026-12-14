/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: token("primary"),
          dark: token("primary-dark"),
          soft: token("primary-soft"),
          ring: token("primary-ring"),
        },
        lilac: { DEFAULT: token("lilac"), soft: token("lilac-soft") },
        sun: { DEFAULT: token("sun"), soft: token("sun-soft") },
        mint: { DEFAULT: token("mint"), soft: token("mint-soft") },
        sky: { DEFAULT: token("sky"), soft: token("sky-soft") },
        peach: { DEFAULT: token("peach"), soft: token("peach-soft") },
        ink: {
          DEFAULT: token("ink"),
          muted: token("ink-muted"),
          faint: token("ink-faint"),
        },
        page: token("page"),
        surface: token("surface"),
        shell: token("shell"),
        line: {
          DEFAULT: "rgb(var(--color-ink) / 0.09)",
          strong: "rgb(var(--color-ink) / 0.18)",
        },
        success: token("success"),
        warning: token("warning"),
        danger: token("danger"),
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        lift: "var(--shadow-lift)",
        brand: "var(--shadow-brand)",
        bar: "var(--shadow-bar)",
        clay: "var(--shadow-clay)",
      },
      maxWidth: {
        app: "var(--app-max-width)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--tilt, 0deg))" },
          "50%": { transform: "translateY(-8px) rotate(var(--tilt, 0deg))" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 300ms ease both",
        float: "float 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
