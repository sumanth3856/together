/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Graphite screening-room neutral ramp
        "background": "var(--bg-base, #141415)",
        "surface": "var(--surface-base, #19191b)",
        "surface-container": "var(--surface-container, #19191b)",
        "surface-container-low": "var(--surface-container-low, #141415)",
        "surface-container-high": "var(--surface-container-high, #232325)",
        "surface-container-highest": "var(--surface-container-highest, #2c2c2f)",
        "surface-container-lowest": "var(--surface-container-lowest, #0f0f10)",
        "surface-variant": "var(--surface-variant, #232325)",
        "surface-bright": "var(--surface-bright, #2c2c2f)",
        "surface-dim": "var(--surface-dim, #0f0f10)",
        "surface-tint": "#e53935",

        // Text hierarchy (3 roles)
        "on-background": "var(--text-primary, #ededed)",
        "on-surface": "var(--text-primary, #ededed)",
        "on-surface-variant": "var(--text-secondary, #a1a1a6)",
        "on-surface-muted": "var(--text-muted, #85858b)",

        // Primary Accent (Cinema Red)
        "primary": "var(--primary-accent, #e53935)",
        "primary-hover": "#d32f2f",
        "primary-container": "var(--primary-container, rgba(229, 57, 53, 0.14))",
        "on-primary": "#ffffff",
        "on-primary-container": "#ffcdd2",

        // Secondary & Neutral Accents
        "secondary": "#85858b",
        "secondary-container": "rgba(237, 237, 237, 0.06)",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#ededed",

        // Hairline dividers
        "outline": "var(--outline, rgba(237, 237, 237, 0.12))",
        "outline-variant": "var(--outline-subtle, rgba(237, 237, 237, 0.08))",

        // Semantic Status Colors
        "error": "#e5484d",
        "error-container": "rgba(229, 72, 77, 0.14)",
        "on-error": "#ffffff",
        "on-error-container": "#fca5a5",

        "success": "#4cc38a",
        "success-container": "rgba(76, 195, 138, 0.14)",
        "on-success": "#0f0f10",
        "on-success-container": "#86efac",

        "tertiary": "#a1a1a6",
        "tertiary-container": "rgba(237, 237, 237, 0.08)",
        "on-tertiary": "#ededed",
        "on-tertiary-container": "#ededed",
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "sm": "0.375rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "24px",
        "margin-lg": "64px",
        "margin-sm": "16px",
        "margin-md": "32px",
        "container-max": "1440px",
        "unit": "4px",
      },
      fontFamily: {
        "sans": ["var(--font-sans)", "system-ui", "sans-serif"],
        "mono": ["var(--font-mono)", "ui-monospace", "monospace"],
        "label-sm": ["var(--font-sans)", "system-ui", "sans-serif"],
        "headline-md": ["var(--font-sans)", "system-ui", "sans-serif"],
        "display-lg": ["var(--font-sans)", "system-ui", "sans-serif"],
        "body-lg": ["var(--font-sans)", "system-ui", "sans-serif"],
        "body-md": ["var(--font-sans)", "system-ui", "sans-serif"],
        "label-lg": ["var(--font-sans)", "system-ui", "sans-serif"],
        "headline-lg": ["var(--font-sans)", "system-ui", "sans-serif"],
        "title-md": ["var(--font-sans)", "system-ui", "sans-serif"],
        "title-sm": ["var(--font-sans)", "system-ui", "sans-serif"],
        "display-accent": ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "2xs": "0 1px 2px rgba(0, 0, 0, 0.12)",
        "soft": "0 1px 2px rgba(0, 0, 0, 0.08)",
        "card": "var(--shadow-card, 0 1px 2px rgba(0, 0, 0, 0.2))",
        "lift": "var(--shadow-lift, 0 8px 24px rgba(0, 0, 0, 0.24))",
        "glow": "var(--shadow-card, 0 1px 2px rgba(0, 0, 0, 0.2))",
        "cinema": "var(--shadow-cinema, 0 12px 32px rgba(0, 0, 0, 0.35))"
      },
      transitionTimingFunction: {
        "expo": "cubic-bezier(0.22, 1, 0.36, 1)",
        "expo-in-out": "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      transitionDuration: {
        "fast": "150ms",
        "slow": "320ms"
      },
    },
  },
  plugins: [],
}
