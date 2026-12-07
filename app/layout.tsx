import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { portfolio } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-plus-jakarta",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    {
      path: "./fonts/barlow-condensed-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/barlow-condensed-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0B090E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.site.url),
  title: {
    default: portfolio.site.title,
    template: "%s | Ashwin A A.",
  },
  description: portfolio.site.description,
  keywords: [
    "Ashwin A A",
    "Software Developer",
    "Full-Stack Engineer",
    "AI Engineer",
    "RAG",
    "Next.js",
    "Python",
    "FastAPI",
    "Coimbatore",
  ],
  authors: [{ name: "Ashwin A A.", url: portfolio.site.url }],
  creator: "Ashwin A A.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolio.site.url,
    siteName: "Ashwin A A.",
    title: portfolio.site.title,
    description: portfolio.site.description,
    images: [
      {
        url: portfolio.site.ogImage,
        width: 1200,
        height: 630,
        alt: portfolio.site.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.site.title,
    description: portfolio.site.description,
    images: [portfolio.site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var key = 'ashwin-portfolio-theme';
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || ((!stored || stored === 'system') && prefersDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ashwin A A.",
    url: portfolio.site.url,
    email: `mailto:${portfolio.contact.email}`,
    jobTitle: "Software Developer",
    description: portfolio.site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressCountry: "IN",
    },
    sameAs: [portfolio.contact.githubUrl, portfolio.contact.linkedinUrl],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)]"
          >
            Skip to main content
          </a>
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
