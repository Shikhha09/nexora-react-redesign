import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexora - AI-Powered Memory & Knowledge Management",
  description: "Transform how you capture, organize, and recall information with AI-powered memory management",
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

