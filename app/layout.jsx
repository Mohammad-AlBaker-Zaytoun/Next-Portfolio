import "./globals.css";
import { JetBrains_Mono } from "next/font/google";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// components
import Header from "@/components/Header";
import { pageMetadata, siteUrl } from "@/lib/metadata";

const JETBRAINSMONO = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

const siteTitle = "Mohammad Zaytoun | Senior Software Engineer & Team Lead";
const siteDescription =
  "Senior software engineer and team lead in Lebanon. 8+ years building messaging platforms (WhatsApp, Instagram, SMS) and full-stack products with Laravel, Next.js, Node.js and SQL Server. Open to full-time remote roles.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title: siteTitle, description: siteDescription }),
};

// Tells search engines who the site is about.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammad Zaytoun",
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  jobTitle: "Senior Software Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Al Maaref University" },
  address: { "@type": "PostalAddress", addressCountry: "LB" },
  sameAs: [
    "https://github.com/Mohammad-AlBaker-Zaytoun",
    "https://www.linkedin.com/in/mohammad-al-baker-zaytoun-337625135/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${JETBRAINSMONO.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <Header />
        <StairTransition />
        <PageTransition>
          {children}
          <Analytics />
          <SpeedInsights />
        </PageTransition>
      </body>
    </html>
  );
}
