import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { APP_URL, SITE_URL } from "@/lib/links";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

export const viewport: Viewport = {
  themeColor: "#fff8f0",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Learn With Alphonso: Learn English, French and Spanish",
    template: "%s | Learn With Alphonso",
  },
  description:
    "Learn English, French or Spanish in a few minutes a day. 1,800+ short lessons, a free level test (A1 to C1) and a daily review of the words you are about to forget. Free on the web, iPhone beta open.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Learn With Alphonso: Learn English, French and Spanish",
    description:
      "Learn English, French or Spanish in a few minutes a day. 1,800+ short lessons, a free level test and a daily review. Free on the web, iPhone beta open.",
    siteName: "Learn With Alphonso",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alphonso the llama, mascot of Learn With Alphonso",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn With Alphonso: Learn English, French and Spanish",
    description:
      "Learn English, French or Spanish in a few minutes a day. 1,800+ short lessons, a free level test and a daily review. Free on the web, iPhone beta open.",
    images: ["/og-image.png"],
  },
};

// Real fields only -- no fabricated ratings/review counts. Kept as plain
// objects (not a shared lib) since layout.tsx is the only place either is
// used.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Obsidian Media",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
};

const SOFTWARE_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Learn with Alphonso",
  url: APP_URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "iOS, Web",
  // The free tier only. Alphonso Pro's price is set per country at checkout, so it is not stated here.
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

function jsonLdScript(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunito.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(ORGANIZATION_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(SOFTWARE_APPLICATION_JSON_LD) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
