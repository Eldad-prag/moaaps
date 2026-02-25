import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoAPPS — Mother of All Apps",
  description:
    "One AI agent to control them all. Voice-powered automation across every app on your phone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
