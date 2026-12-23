import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elangovan.G.R — Electrical & Electronics Engineering Portfolio",
  description:
    "Futuristic engineering portfolio of Elangovan.G.R, an Electrical & Electronics Engineering (EEE) student focused on power systems, embedded IoT telemetry, power electronics, and smart automation.",
  keywords: [
    "Elangovan.G.R",
    "EEE Portfolio",
    "Electrical and Electronics Engineering",
    "ESP32",
    "Power Electronics",
    "Industrial IoT",
    "Smart Grid",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#05080F] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
