import type { Metadata } from "next";
import "flatpickr/dist/flatpickr.css";
import "react-loading-skeleton/dist/skeleton.css";
import "react-medium-image-zoom/dist/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Cafe Management",
  description: "Sistem manajemen cafe modern dengan glassmorphism"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
