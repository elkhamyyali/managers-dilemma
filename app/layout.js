import "./globals.css";
import { Oswald, Inter } from "next/font/google";
import { SITE } from "../lib/game";

const display = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = "The Manager's Dilemma: a 90-second football manager game";
const description = "Six big calls in 90 seconds. Sub the star, park the bus, back the keeper. Keep the fans, the board and the dressing room on your side. Free, no sign-up.";

export const metadata = {
  metadataBase: new URL(SITE),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE, siteName: "The Manager's Dilemma", type: "website", images: [{ url: "/api/og", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/api/og"] },
  keywords: ["football manager game", "manager simulator", "football quiz", "tactics game", "browser game", "football decisions"],
};
export const viewport = { themeColor: "#050a18", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  const ld = {
    "@context": "https://schema.org", "@type": "WebApplication",
    name: "The Manager's Dilemma", url: SITE, applicationCategory: "GameApplication",
    operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, description,
  };
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
