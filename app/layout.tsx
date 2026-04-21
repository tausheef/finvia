import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finvia — Redefining Finance Through Innovation",
  description: "Finvia delivers intelligent financial solutions powered by cutting-edge technology.",
  keywords: ["fintech", "finance", "investment", "wealth management", "innovation"],
  openGraph: {
    title: "Finvia — Redefining Finance Through Innovation",
    description: "Intelligent financial solutions powered by cutting-edge technology.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finvia — Redefining Finance Through Innovation",
    description: "Intelligent financial solutions powered by cutting-edge technology.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
