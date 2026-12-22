import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shriram V — AI & Acoustic Systems Portfolio",
  description:
    "Personal portfolio of Shriram V, B.Tech (AI & DS) student and AI & Acoustic Systems Engineer in Tamil Nadu, India. Specializing in onboard piezo-acoustic intelligence, phononic diagnostics, and 1U CubeSat telemetry.",
  keywords: [
    "Shriram V",
    "AI & Acoustic Systems Engineer",
    "Piezo-Acoustics",
    "Phononic Audit",
    "1U CubeSat",
    "On-Board Data Handling",
    "Artificial Intelligence and Data Science",
  ],
  openGraph: {
    title: "Shriram V — AI & Acoustic Systems Portfolio",
    description:
      "Building onboard piezo-acoustic intelligence, phononic diagnostics, and data-driven software for aerospace, healthcare, and structural integrity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
    >
      <body className="bg-[#0A0A0A] text-[#F5F5F5] antialiased selection:bg-[#DC143C] selection:text-[#F5F5F5]">
        {children}
      </body>
    </html>
  );
}
