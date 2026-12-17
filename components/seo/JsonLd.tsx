import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": `${siteConfig.siteUrl}/#business`,
    name: siteConfig.businessName,
    founder: { "@type": "Person", name: siteConfig.ownerName },
    url: siteConfig.siteUrl,
    image: siteConfig.ownerPhoto
      ? `${siteConfig.siteUrl}${siteConfig.ownerPhoto}`
      : `${siteConfig.siteUrl}/brand/logo.png`,
    logo: `${siteConfig.siteUrl}/brand/logo.png`,
    telephone: siteConfig.phone ?? undefined,
    email: siteConfig.email ?? undefined,
    description: `Licensed electrician based in ${siteConfig.homeCity}, CA. ${siteConfig.licenseLine}.`,
    // Service-area business: city, state and ZIP only. The street address is never published.
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address ?? undefined,
      addressLocality: siteConfig.city ?? undefined,
      addressRegion: siteConfig.state ?? undefined,
      postalCode: siteConfig.zip ?? undefined,
      addressCountry: "US",
    },
    areaServed: [
      ...siteConfig.serviceTowns.map((town) => ({
        "@type": "City",
        name: `${town}, CA`,
      })),
      { "@type": "AdministrativeArea", name: "San Luis Obispo County, CA" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "15:30",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${siteConfig.siteUrl}/services#${s.slug}` },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
