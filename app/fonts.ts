// app/fonts.ts
import localFont from "next/font/local";
import { Inter } from "next/font/google";

export const inter = Inter({
    subsets: ['latin'],
  variable: "--font-inter",
});

export const sfPro = localFont({
  src: [
    {
      path: "./fonts/sf-pro/SF-Pro-Text-Regular.otf",
      style: "normal",
      weight: "100 900",
    },
  ],
  variable: "--font-sfpro",
  display: "swap",
  fallback: [
    "-apple-system",
    "BlinkMacSystemFont",
    "system-ui",
    "Inter",
    "sans-serif",
  ],
});
