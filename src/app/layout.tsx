import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { getSiteUrl, defaultOgImage } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ToasterClient } from "@/components/toaster-client";

const display = Manrope({ subsets: ["latin"], weight: "800", variable: "--font-manrope" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const fontVars = [display.variable, body.variable].join(" ");

const site = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: site,
  title: {
    default: "Dimuth Menikgamage",
    template: "%s | Dimuth Menikgamage",
  },
  description:
    "Senior Software Engineer @ Crédit Agricole CIB. Building reliable platforms, APIs, and developer tools.",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: "Dimuth Menikgamage – Blog RSS Feed" },
      ],
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Dimuth Menikgamage",
    description: "Senior Software Engineer @ Crédit Agricole CIB.",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Dimuth Menikgamage — Portfolio",
      },
    ],
    siteName: "Dimuth Menikgamage",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dimuth Menikgamage",
    description: "Senior Software Engineer @ Crédit Agricole CIB.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVars} data-scroll-behavior="smooth">
      <body className="fx-page flex min-h-dvh flex-col">
        <ThemeProvider
          attribute={["class", "data-fx-theme"]}
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <ToasterClient />
        </ThemeProvider>
        {/* Vercel Web Analytics */}
        <Analytics />
        {/* Vercel Speed Insights (Core Web Vitals) */}
        <SpeedInsights />
      </body>
    </html>
  );
}
