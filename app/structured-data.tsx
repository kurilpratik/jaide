import { contact, faq, services, site, team } from "./content";

/* Schema.org data for Google. The business block mirrors the Google Business Profile,
   so keep its name, address, phone and hours in step with the listing. */

export const businessId = `${site.url}/#business`;

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps a value from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: site.name,
      legalName: site.legalName,
      description: site.description,
      url: site.url,
      logo: `${site.url}/icons/square-512.png`,
      image: `${site.url}/opengraph-image.jpg`,
      telephone: contact.phoneHref.replace("tel:", ""),
      email: contact.email,
      priceRange: "₹₹",
      currenciesAccepted: "INR, USD",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
      hasMap: site.googleBusiness,
      sameAs: [site.googleBusiness, contact.instagram],
      areaServed: [
        { "@type": "City", name: "Lucknow" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      founder: { "@type": "Person", name: site.founder },
      employee: team.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.title,
        ...(m.linkedin && { sameAs: m.linkedin }),
      })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: contact.phoneHref.replace("tel:", ""),
        email: contact.email,
      },
      knowsAbout: services.items.flatMap((s) => s.includes),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": businessId },
    },
  ],
};

export const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};
