import { Helmet } from "react-helmet-async";
import { buildCanonicalUrl, OG_IMAGE_ALT, OG_IMAGE_URL } from "@/config/seo";
import { venue } from "@/data/venueData";

export interface SEOProps {
  title: string;
  description: string;
  /** Route path such as "/", "/the-venue", "/enquire". Omit on 404 pages. */
  path?: string;
  /** Absolute HTTPS image URL for Open Graph & Twitter cards. */
  image?: string;
  imageAlt?: string;
  /** When true, emits `noindex, nofollow` and omits canonical (prevents Soft 404 indexing). */
  noindex?: boolean;
  /** One or more Schema.org JSON-LD objects to inject in `<head>`. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Per-page Technical SEO head manager powered by `react-helmet-async`.
 * Populates unique title, meta description, self-referencing canonical,
 * Open Graph, Twitter Card and JSON-LD structured data at both build-time
 * pre-render and client-side navigation.
 */
export default function SEO({
  title,
  description,
  path,
  image = OG_IMAGE_URL,
  imageAlt = OG_IMAGE_ALT,
  noindex = false,
  jsonLd,
}: SEOProps) {
  const canonicalUrl = !noindex && path ? buildCanonicalUrl(path) : undefined;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />

      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}

      {/* Open Graph */}
      <meta property="og:site_name" content={venue.name} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data (JSON-LD) */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
