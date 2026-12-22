import { IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";

export const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: "400",
});

export const zodiak = localFont({
  src: [
    {
      path: "./fonts/zodiak/Zodiak-Variable.woff2",
      style: "normal",
    },
    {
      path: "./fonts/zodiak/Zodiak-VariableItalic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-body",
});

export const cabinetGrotesk = localFont({
  src: [
    {
      path: "./fonts/cabinet-grotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});
