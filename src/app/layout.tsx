import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seth Kovo I. Gonzales | IT Graduate & Photo/Video Creator",
  description:
    "Portfolio of Seth Kovo I. Gonzales, an IT graduate and photo & video creator.",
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