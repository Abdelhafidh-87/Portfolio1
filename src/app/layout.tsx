import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const description =
  "Software engineer focused on backend development, scalable systems, Artificial Intelligence, and practical software that solves real problems.";
const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  alternates: siteUrl ? { canonical: "/" } : undefined,
  title: {
    default: `${portfolio.brand} — Software Engineer & AI Developer`,
    template: `%s | ${portfolio.brand}`,
  },
  description,
  applicationName: portfolio.brand,
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "FastAPI",
    "PostgreSQL",
  ],
  openGraph: {
    ...(siteUrl ? { url: siteUrl } : {}),
    type: "website",
    title: `${portfolio.brand} — Software Engineer & AI Developer`,
    description,
    siteName: portfolio.brand,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.brand} — Software Engineer & AI Developer`,
    description,
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
