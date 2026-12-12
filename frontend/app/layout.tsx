
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurelia Residences | Luxury Living, Elevated",
  description:
    "Discover Aurelia Residences — an exclusive luxury residential experience with interactive 3D exploration, elegant apartments, and premium living.",
  applicationName: "Aurelia Residences",
  keywords: [
    "Aurelia Residences",
    "Luxury Apartments",
    "3D Property Tour",
    "Virtual Real Estate Tour",
    "Luxury Living",
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
