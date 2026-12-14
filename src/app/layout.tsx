import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FSTechSpace TV | Technology, Startups & Innovation",
  description:
    "Explore technology developments, AI, startups, business, markets and innovation with FSTechSpace TV.",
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
