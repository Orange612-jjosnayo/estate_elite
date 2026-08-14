/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "on-secondary-fixed": "#241a00",
        "background": "#fbf9f9",
        "surface-dim": "#dbdad9",
        "inverse-surface": "#303031",
        "on-primary-container": "#858383",
        "error": "#ba1a1a",
        "on-primary-fixed": "#1c1b1b",
        "on-secondary-container": "#745c00",
        "surface-bright": "#fbf9f9",
        "on-tertiary-fixed-variant": "#454747",
        "on-background": "#1b1c1c",
        "inverse-on-surface": "#f2f0f0",
        "error-container": "#ffdad6",
        "on-surface-variant": "#444748",
        "on-error": "#ffffff",
        "secondary-fixed": "#ffe088",
        "tertiary-fixed": "#e2e2e2",
        "surface-tint": "#5f5e5e",
        "primary-fixed-dim": "#c8c6c5",
        "surface-container-high": "#e9e8e7",
        "on-primary": "#ffffff",
        "surface-variant": "#e4e2e2",
        "on-secondary-fixed-variant": "#574500",
        "surface": "#fbf9f9",
        "on-error-container": "#93000a",
        "secondary": "#735c00",
        "primary-fixed": "#e5e2e1",
        "secondary-fixed-dim": "#e9c349",
        "on-tertiary-fixed": "#1a1c1c",
        "primary": "#000000",
        "outline": "#747878",
        "inverse-primary": "#c8c6c5",
        "secondary-container": "#fed65b",
        "on-secondary": "#ffffff",
        "outline-variant": "#c4c7c7",
        "on-surface": "#1b1c1c",
        "surface-container-lowest": "#ffffff",
        "tertiary-container": "#1a1c1c",
        "on-primary-fixed-variant": "#474746",
        "surface-container-low": "#f5f3f3",
        "on-tertiary": "#ffffff",
        "tertiary": "#000000",
        "primary-container": "#1c1b1b",
        "tertiary-fixed-dim": "#c6c6c7",
        "on-tertiary-container": "#838484",
        "surface-container-highest": "#e4e2e2",
        "surface-container": "#efeded"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "container-max": "1440px",
        "margin-desktop": "64px",
        "unit": "8px",
        "gutter": "24px",
        "margin-mobile": "20px"
      },
      "fontFamily": {
        "body-lg": [
          "Montserrat"
        ],
        "display-lg": [
          "Playfair Display"
        ],
        "display-lg-mobile": [
          "Playfair Display"
        ],
        "headline-md": [
          "Playfair Display"
        ],
        "label-caps": [
          "Montserrat"
        ],
        "headline-lg": [
          "Playfair Display"
        ],
        "body-md": [
          "Montserrat"
        ]
      },
      "fontSize": {
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "letterSpacing": "0.01em",
            "fontWeight": "400"
          }
        ],
        "display-lg": [
          "64px",
          {
            "lineHeight": "72px",
            "letterSpacing": "-0.02em",
            "fontWeight": "600"
          }
        ],
        "display-lg-mobile": [
          "40px",
          {
            "lineHeight": "48px",
            "letterSpacing": "-0.01em",
            "fontWeight": "600"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "fontWeight": "500"
          }
        ],
        "label-caps": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.1em",
            "fontWeight": "600"
          }
        ],
        "headline-lg": [
          "32px",
          {
            "lineHeight": "40px",
            "fontWeight": "500"
          }
        ],
        "body-md": [
          "16px",
          {
            "lineHeight": "24px",
            "fontWeight": "400"
          }
        ]
      }
    },
  },
  plugins: [],
}
