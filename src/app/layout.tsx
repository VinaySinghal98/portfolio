import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vinay Singhal — Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer specializing in React, TypeScript, and real-time web applications. 4 years building at Zenarate.",
  keywords: ["Frontend Engineer", "React", "TypeScript", "Next.js", "Vinay Singhal"],
  openGraph: {
    title: "Vinay Singhal — Senior Frontend Engineer",
    description: "Building fast, interactive, production-grade web apps.",
    url: "https://vinaybuilds.in",
    siteName: "Vinay Singhal Portfolio",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
