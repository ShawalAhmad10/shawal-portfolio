import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Shawal Ahmad | Frontend Developer",
  description:
    "Premium developer portfolio of Shawal Ahmad, a Frontend Developer and BS Computer Science student at FAST NUCES.",
  keywords: [
    "Shawal Ahmad",
    "Frontend Developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
    "FAST NUCES"
  ],
  authors: [{ name: "Shawal Ahmad" }]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} bg-(--background) text-(--foreground) antialiased`}
      >
        {children}
      </body>
    </html>
  );
}