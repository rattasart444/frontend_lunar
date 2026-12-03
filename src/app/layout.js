
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";

//================================================================================//
// Font Configuration
//================================================================================//

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

//================================================================================//
// Metadata
//================================================================================//

export const metadata = {
  title: "Lunar — Curated Essentials for Modern Living",
  description:
    "Discover furniture, lighting, and decor that transforms your space into a sanctuary.",
};

//================================================================================//
// Root Layout
//================================================================================//

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-foreground">
        <IntroLoader />
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
