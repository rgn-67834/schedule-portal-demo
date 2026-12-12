import type { Metadata } from "next";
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

const siteUrl = "https://schedule-portal-demo.up.railway.app";
const siteDescription = "Shared calendars for the groups you belong to.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Schedule Portal",
  description: siteDescription,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Schedule Portal",
    title: "Schedule Portal",
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Schedule Portal: shared calendars for the groups you belong to",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schedule Portal",
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
