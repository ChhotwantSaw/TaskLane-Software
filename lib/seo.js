// Search and AI-answer metadata, built from the site copy in lib/content.js.
import { brand, email, phone, serviceGroups, stack, faqs } from "@/lib/content";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.stellarsolution.in").replace(/\/$/, "");
export const tagline = "Software, automation and AI";
export const metaDescription =
  "Stellar Solution builds web apps, portals, integrations and AI automation for operations-heavy businesses in India. Free 30-minute call, fixed price.";
export const description =
  "Stellar Solution builds web apps, portals, integrations and dashboards for operations-heavy businesses in India, then adds AI assistants, workflow automation and optimization where they save time or money.";

const orgId = `${siteUrl}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: brand,
      url: siteUrl,
      logo: `${siteUrl}/icon-512.png`,
      image: `${siteUrl}/opengraph-image`,
      description,
      email,
      telephone: phone.replace(/\s/g, ""),
      areaServed: { "@type": "Country", name: "India" },
      address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email,
        telephone: phone.replace(/\s/g, ""),
        availableLanguage: ["English"],
        url: `${siteUrl}/contact`,
      },
      knowsAbout: [...serviceGroups.flatMap((g) => g.items.map((i) => i.title)), ...stack],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: serviceGroups.map((g) => ({
          "@type": "OfferCatalog",
          name: g.title,
          itemListElement: g.items.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: i.title, description: i.text, provider: { "@id": orgId } },
          })),
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: brand,
      description,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// Renders a JSON-LD block. "<" is escaped so content can never close the script tag.
export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
