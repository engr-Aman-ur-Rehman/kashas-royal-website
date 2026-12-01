import { footerOnlyContact, venue, type FaqCategory } from "@/data/venueData";
import { media } from "@/data/media";

export const SITE_URL = "https://kashasroyal.com";
export const OG_IMAGE_URL = `${SITE_URL}/images/og-kashas-royal.jpg`;
export const OG_IMAGE_ALT =
  "Kashas Royal Romford banqueting hall dressed with blossom trees, crystal chandeliers and mood lighting for a wedding";
export const LOGO_URL = `${SITE_URL}/images/kashas-royal-logo.png`;

/** Builds the canonical HTTPS URL matching sitemap.xml cleanly. */
export function buildCanonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Global EventVenue + LocalBusiness JSON-LD connecting Kashas Royal cleanly
 * with its Google Business Profile (NAP, hours, capacity, amenities & social).
 */
export function buildVenueJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EventVenue", "LocalBusiness"],
    "@id": `${SITE_URL}/#venue`,
    name: venue.name,
    url: SITE_URL,
    slogan: venue.tagline,
    description:
      "Luxury customisable banqueting hall and wedding venue in Romford, Essex for up to 400 guests, offering in-house catering by Kashas Events, bespoke décor tiers and flexible dry hire.",
    telephone: venue.phone.href.replace(/^tel:/, ""),
    email: footerOnlyContact.email,
    image: [OG_IMAGE_URL, media.hero.src],
    logo: LOGO_URL,
    maximumAttendeeCapacity: venue.maxGuests,
    address: {
      "@type": "PostalAddress",
      streetAddress: venue.address.street,
      addressLocality: venue.address.town,
      addressRegion: venue.address.region,
      postalCode: venue.address.postcode,
      addressCountry: "GB",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "00:00",
      },
    ],
    sameAs: ["https://www.instagram.com/royalkashas/"],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Wheelchair accessible ground floor",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air conditioning",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private changing room",
        value: true,
      },
    ],
  };
}

/** BreadcrumbList JSON-LD for inner pages. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

/** FAQPage JSON-LD generated directly from the visible FAQ accordion data on /enquire. */
export function buildFaqJsonLd(categories: readonly FaqCategory[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap((category) =>
      category.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.join(" "),
        },
      })),
    ),
  };
}
