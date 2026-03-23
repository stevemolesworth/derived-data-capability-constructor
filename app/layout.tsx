import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DDCC — Derived Data Capability Constructor",
  description: "Build and publish AI-powered GRC insight capabilities for Diligent products.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
