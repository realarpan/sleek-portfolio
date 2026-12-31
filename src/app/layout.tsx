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
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/uhnmp054q8mevwxwzetd",
        alt: "Happy New Year 2027"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 2027 — Arpan",
    description: "Wishing you a year filled with wonder, courage and beautiful beginnings.",
    images: [
      "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/uhnmp054q8mevwxwzetd"
    ]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
