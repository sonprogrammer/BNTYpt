/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bar: "var(--bar)",
        surface: "var(--surface)",
        raised: "var(--raised)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        control: "var(--control)",
        chalk: "var(--text)",
        "chalk-muted": "var(--text-muted)",
        primary: "var(--primary)",
        "primary-hover": "var(--primary-hover)",
        accent: "var(--accent)",
        diet: "var(--diet)",
        ok: "var(--ok)",
        logo: "var(--logo)",
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', "-apple-system", '"Apple SD Gothic Neo"', "sans-serif"],
      },
      fontSize: {
        title: ["clamp(28px, 3.2vw, 36px)", { lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "800" }],
        heading: ["20px", { lineHeight: "1.4", fontWeight: "700" }],
        body: ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        note: ["16px", { lineHeight: "1.75", fontWeight: "400" }],
        small: ["14px", { lineHeight: "1.5", fontWeight: "500" }],
      },
    },
  },
  plugins: [],
}
