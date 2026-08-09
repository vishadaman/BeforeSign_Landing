import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { EarlyAccessProvider } from "@/components/early-access/context";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteTitle = "BeforeSign — Know Everything. Before You Sign.";
const siteDescription =
  "BeforeSign is an AI contract intelligence platform that reads, explains, and risk-scores your contracts in plain English before you sign — so you never sign blind again.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s — BeforeSign",
  },
  description: siteDescription,
  keywords: [
    "AI contract review",
    "contract intelligence",
    "contract analysis AI",
    "risk detection",
    "legal AI",
    "contract negotiation AI",
    "BeforeSign",
  ],
  authors: [{ name: "BeforeSign" }],
  creator: "BeforeSign",
  publisher: "BeforeSign",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "BeforeSign",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@beforesign",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink selection:bg-accent selection:text-accent-foreground">
        <ThemeProvider>
          <EarlyAccessProvider>{children}</EarlyAccessProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
