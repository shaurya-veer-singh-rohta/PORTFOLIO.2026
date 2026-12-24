import type { Metadata, Viewport } from "next";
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
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Shaurya Veer Singh Rohta (SVSR) — CS & AI Undergraduate",
  description:
    "Personal portfolio of Shaurya Veer Singh Rohta (SVSR), a Computer Science & Artificial Intelligence undergraduate at Newton School of Technology, Rishihood University. Building intelligent digital experiences and accessible software.",
  keywords: [
    "Shaurya Veer Singh Rohta",
    "SVSR",
    "Computer Science",
    "Artificial Intelligence",
    "Newton School of Technology",
    "Rishihood University",
    "SignBridge",
    "Software Developer Portfolio",
  ],
  authors: [{ name: "Shaurya Veer Singh Rohta" }],
  creator: "Shaurya Veer Singh Rohta",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Shaurya Veer Singh Rohta (SVSR) — CS & AI Undergraduate",
    description:
      "Building intelligent digital experiences, solving problems through code, and exploring the intersection of artificial intelligence and software engineering.",
    siteName: "SVSR Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaurya Veer Singh Rohta (SVSR) — CS & AI Undergraduate",
    description:
      "Computer Science & Artificial Intelligence undergraduate at Newton School of Technology, Rishihood University.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#0c0c0b] text-[#f4f4f0]">
        {children}
      </body>
    </html>
  );
}
