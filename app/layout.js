import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/content";
import { siteUrl, tagline, metaDescription as description, organizationSchema, JsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-brand" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${brand} | ${tagline}`, template: `%s | ${brand}` },
  description,
  applicationName: brand,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: brand, url: "/", title: `${brand} | ${tagline}`, description },
  twitter: { card: "summary_large_image", title: `${brand} | ${tagline}`, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "technology",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <JsonLd data={organizationSchema} />
        {children}
      </body>
    </html>
  );
}
