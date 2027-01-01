import type { Metadata } from "next";
import "./globals.css";

const previewImage = "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/uhnmp054q8mevwxwzetd";

export const metadata: Metadata = {
  title: "A New Chapter — 2027 | Arpan",
  description: "A fresh chapter. A little more courage. A thousand small reasons to feel alive. Here's to everything waiting to find you in 2027.",
  applicationName: "A New Chapter",
  themeColor: "#090d1c",
  openGraph: {
    title: "A New Chapter — 2027 | Arpan",
    description: "A little optimism goes a long way. Here's to the next chapter.",
    type: "website",
    images: [{ url: previewImage, alt: "A New Chapter — Happy New Year 2027" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "A New Chapter — 2027 | Arpan",
    description: "A little optimism goes a long way. Here's to the next chapter.",
    images: [previewImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
