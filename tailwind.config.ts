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
        zoho: {
          blue: "#0C4DA2",
          lightblue: "#1A73E8",
          gray: "#F4F6F9",
        },
      },
    },
  },
  plugins: [],
};

export default config;
