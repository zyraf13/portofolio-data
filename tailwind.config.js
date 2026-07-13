/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      "colors": {
        "on-secondary-container": "#e6ecff",
        "secondary": "#adc6ff",
        "surface-bright": "#39383e",
        "on-primary-fixed-variant": "#004e5c",
        "surface-dim": "#131318",
        "on-primary": "#003640",
        "on-tertiary-fixed": "#141b2b",
        "on-primary-container": "#00424f",
        "secondary-container": "#0566d9",
        "tertiary-fixed-dim": "#c0c6db",
        "surface-variant": "#35343a",
        "surface-tint": "#4cd7f6",
        "error": "#ffb4ab",
        "on-tertiary": "#293040",
        "on-secondary": "#002e6a",
        "on-secondary-fixed": "#001a42",
        "tertiary-container": "#9fa6ba",
        "secondary-fixed-dim": "#adc6ff",
        "secondary-fixed": "#d8e2ff",
        "tertiary-fixed": "#dce2f7",
        "on-error-container": "#ffdad6",
        "on-background": "#e4e1e9",
        "on-secondary-fixed-variant": "#004395",
        "primary-fixed-dim": "#4cd7f6",
        "inverse-primary": "#00687a",
        "on-tertiary-fixed-variant": "#404758",
        "on-error": "#690005",
        "background": "#131318",
        "on-primary-fixed": "#001f26",
        "surface-container-high": "#2a292f",
        "primary-fixed": "#acedff",
        "inverse-surface": "#e4e1e9",
        "inverse-on-surface": "#303036",
        "surface": "#131318",
        "error-container": "#93000a",
        "on-surface": "#e4e1e9",
        "primary-container": "#06b6d4",
        "outline-variant": "#3d494c",
        "surface-container-highest": "#35343a",
        "on-tertiary-container": "#353c4c",
        "surface-container-low": "#1b1b20",
        "surface-container": "#1f1f25",
        "outline": "#869397",
        "primary": "#4cd7f6",
        "surface-container-lowest": "#0e0e13",
        "on-surface-variant": "#bcc9cd",
        "tertiary": "#c0c6db"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "base": "4px",
        "section-gap-mobile": "64px",
        "container-max": "1280px",
        "gutter": "24px",
        "section-gap-desktop": "120px"
      },
      "fontFamily": {
        "body-md": ["Inter"],
        "label-caps": ["JetBrains Mono"],
        "body-lg": ["Inter"],
        "display-lg": ["Space Grotesk"],
        "headline-sm": ["Space Grotesk"],
        "display-lg-mobile": ["Space Grotesk"],
        "headline-md": ["Space Grotesk"]
      },
      "fontSize": {
        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "label-caps": ["12px", {"lineHeight": "1.2", "letterSpacing": "0.1em", "fontWeight": "500"}],
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "display-lg": ["64px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "headline-sm": ["24px", {"lineHeight": "1.4", "fontWeight": "600"}],
        "display-lg-mobile": ["40px", {"lineHeight": "1.2", "fontWeight": "700"}],
        "headline-md": ["32px", {"lineHeight": "1.3", "fontWeight": "600"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
