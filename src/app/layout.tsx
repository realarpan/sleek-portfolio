import type { Metadata } from "next";
import "./globals.css";

const previewImage = "https://res.cloudinary.com/dtz0urit6/image/upload/q_auto:best,f_jpg/cloudinary-tools-uploads/uhnmp054q8mevwxwzetd";

export const metadata: Metadata = {
  title: "Here's to 2027 — A New Year Wish from Arpan",
  description: "One little wish. A whole lot of hope. A personal New Year message from Arpan.",
  applicationName: "Arpan · New Year 2027",
  themeColor: "#090b10",
  openGraph: {
    title: "Here's to 2027 — A New Year Wish from Arpan",
    description: "One little wish. A whole lot of hope.",
    type: "website",
    images: [{ url: previewImage, alt: "A personal New Year wish for 2027" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Here's to 2027 — A New Year Wish from Arpan",
    description: "One little wish. A whole lot of hope.",
    images: [previewImage]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
