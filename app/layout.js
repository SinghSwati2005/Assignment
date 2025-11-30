import React from "react";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Updated font
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "FitFlow - Transform Your Fitness Journey",
  description: "AI-powered fitness platform for sustainable results",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/img1",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/img2",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/img3",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased ${inter.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
