import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TinyTurns.ai - AI for Education",
  description: "Building AI-powered tools that make education accessible to everyone.",
  keywords: ["AI", "Education", "EdTech", "TinyConcepts", "Learning"],
  authors: [{ name: "TinyTurns.ai" }],
  openGraph: {
    title: "TinyTurns.ai - AI for Education",
    description: "Building AI-powered tools that make education accessible to everyone.",
    url: "https://tinyturns.ai",
    siteName: "TinyTurns.ai",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
