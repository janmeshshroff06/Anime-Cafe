import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anime Cafe",
  description: "Fast anime discovery with resilient playback routing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
