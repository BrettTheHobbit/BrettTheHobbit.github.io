/** @type {import('tailwindcss').Config} */
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F2F2F2",
        ink: "#171738",
        muted: "#4A4A68",
        accent: {
          DEFAULT: "#AF1B3F",
          dark: "#8E1533",
          light: "#E8557A", // on ink only
        },
        line: "#CCCCCC",
      },
      fontFamily: {
        sans: ["Inter", ...fontFamily.sans],
        serif: ["Fraunces", ...fontFamily.serif],
        mono: ["IBM Plex Mono", ...fontFamily.mono],
      },
    },
  },
};
