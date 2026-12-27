import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = { title: "OyenLetter", description: "Kirim surat diantar kucing oren" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head><link href="https://fonts.googleapis.com/css2?family=Silkscreen&family=VT323&display=swap" rel="stylesheet" /></head>
      <body>{children}</body>
    </html>
  );
}
