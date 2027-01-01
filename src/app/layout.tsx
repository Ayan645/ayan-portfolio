import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ayan Sheikh | Software Engineer & Creative Editor",
  description:
    "Ayan Sheikh — Computer Engineering student (SPPU '27) building local-first AI & video systems alongside commercial editing work.",
  openGraph: {
    title: "Ayan Sheikh | Software Engineer & Creative Editor",
    description:
      "Local-first AI & video engineering projects (ClipFlow AI, Stremiow, TransitLens AI, Project Unfiber) and commercial editing reels.",
    url: siteUrl,
    siteName: "Ayan Sheikh",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ayan Sheikh | Software Engineer & Creative Editor",
    description:
      "Computer Engineering student (SPPU '27) building local-first AI & video systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
