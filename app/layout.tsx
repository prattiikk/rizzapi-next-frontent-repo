import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle"; // Import the theme toggle component

// Custom fonts
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Metadata configuration
export const metadata: Metadata = {
  title: "RizzApi - Pickup Line API Service",
  description:
    "RizzApi offers a free API to fetch pickup lines for any occasion. Integrate smooth, funny, or creative pickup lines into your app or website.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "RizzApi - Pickup Line API Service",
    description:
      "RizzApi offers a free API to fetch pickup lines for any occasion. Integrate smooth, funny, or creative pickup lines into your app or website.",
    url: "https://rizz-api.vercel.app",
    siteName: "RizzApi",
    images: [
      {
        url: "https://rizz-api.vercel.app/rizzApiCupid1.png", // Image should represent the site
        width: 1200,
        height: 630,
        alt: "Rizz API Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RizzApi - Pickup Line API Service",
    description:
      "RizzApi offers a free API to fetch pickup lines for any occasion. Integrate smooth, funny, or creative pickup lines into your app or website.",
    images: "https://rizz-api.vercel.app/rizzApiCupid1.png", // Same image as Open Graph for Twitter
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Site Verification */}
        <meta
          name="google-site-verification"
          content="9d6bqI_xD6s5sIaQp9k0wU6QpcyqalDpGgm8fiPZS64"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-mono bg-white dark:bg-black antialiased`}
      >
        {/* Navigation */}
        <nav className="flex items-center justify-center gap-8 pt-4 text-sm text-muted-foreground pb-4 dark:text-gray-300">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/docs" className="hover:text-primary transition-colors">
            Docs
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-primary transition-colors">
            Contact
          </Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">
            Pricing
          </Link>
          {/* Theme Toggle Component */}
          <ThemeToggle />
        </nav>

        {/* Page Content */}
        <div>{children}</div>
      </body>
    </html>
  );
}