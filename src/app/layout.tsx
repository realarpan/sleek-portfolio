import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy New Year 2027 — Arpan",
  description: "A little light, a little wonder, and a whole new year. Happy New Year 2027 from Arpan.",
  applicationName: "A New Beginning",
  themeColor: "#07090E",
  openGraph: {
    title: "Happy New Year 2027 — Arpan",
    description: "Wishing you a year filled with wonder, courage and beautiful beginnings.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
