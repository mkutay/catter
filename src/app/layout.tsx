import type { Metadata } from "next";
import { cabinetGrotesk, plex, zodiak } from "@/styles/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Kutay",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "production" && (
          <script
            defer
            data-domain="mkutay.dev"
            src="https://pl.mkutay.dev/js/plausible.js"
          />
        )}
      </head>
      <body
        className={`${zodiak.variable} ${cabinetGrotesk.variable} ${plex.variable} text-foreground bg-background font-body`}
      >
        {children}
      </body>
    </html>
  );
}
