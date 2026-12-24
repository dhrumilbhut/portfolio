import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { site, siteOgDescription } from "@/lib/site";
import "./globals.css";

// Fonts are self-hosted from app/fonts (Geist, SIL Open Font License) rather
// than fetched from Google Fonts at build time, which failed on Vercel.
const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-mono",
  display: "swap",
});

// Runs before first paint so a stored light-theme choice never flashes dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

// Regenerate every page daily so server-rendered copy, including the
// years-of-experience figure in text and metadata, stays current without a redeploy.
export const revalidate = 86400;

// A function (not a constant) so the years figure in the descriptions is
// recomputed each time a page is generated or revalidated.
export const generateMetadata = (): Metadata => ({
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | Dhrumil Bhut",
  },
  // The short summary (~155 chars) fits Google's snippet; the RSS feed keeps
  // the longer siteDescription() with the stack line.
  description: siteOgDescription(),
  keywords: [
    "Dhrumil Bhut",
    "Product Engineer",
    "Backend Systems",
    "Applied AI",
    "Node.js",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "Redis",
    "RabbitMQ",
    "RAG",
    "LLM Evaluation",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: site.title,
    description: siteOgDescription(),
    type: "website",
    url: site.url,
    siteName: site.name,
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  icons: {
    // Versioned query string busts the browser's notoriously sticky favicon cache.
    icon: "/favicon.svg?v=3",
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: browser extensions inject attributes onto <html>
    // (e.g. data-qb-installed) before React hydrates, and the theme script may add
    // the "light" class. Only affects this element.
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* Centered column with dashed side rails running the full page height */}
        <div className="relative mx-auto flex min-h-screen max-w-column flex-col border-x border-dashed border-border">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
