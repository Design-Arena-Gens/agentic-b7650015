import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aïsha Qandisha - Moroccan Folklore",
  description: "Cinematic folkloric horror scene inspired by Moroccan mythology",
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
