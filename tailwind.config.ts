import type { Config } from "tailwindcss";

  export default {
    content: [
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            dark: "#0D1821",
            neutral: "#EFF1F3",
            green: "#4E6E5D",
            gold: "#AD8A64",
            red: "#A44A3F",
          },
        },
      },
    },
    plugins: [],
  } satisfies Config;