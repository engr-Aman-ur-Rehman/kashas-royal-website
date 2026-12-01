import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";
import { consultationSteps, faqCategories, pageMeta, routes, venue } from "@/data/venueData";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/config/seo";
import SEO from "@/components/seo/SEO";
import Accordion from "@/components/ui/Accordion";
import Eyebrow from "@/components/ui/Eyebrow";
import PageHero from "@/components/ui/PageHero";
import SplitHeading from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import EnquiryForm from "@/components/enquire/EnquiryForm";

const enquireSchemas = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: routes.home },
    { name: "Enquire & FAQs", path: routes.enquire },
  ]),
  buildFaqJsonLd(faqCategories),
];

export default function Enquire() {
  return (
    <>
      <SEO
        title={pageMeta.enquire.title}
        description={pageMeta.enquire.description}
        path={routes.enquire}
        jsonLd={enquireSchemas}
      />
      <PageHero
        compact
        eyebrow="Enquire & FAQs"
        title={
          <>
            Let’s Begin Planning Your <em className="text-gold-champagne">Occasion</em>
          </>
        }
        intro="Tell us a little about your event and we will respond personally with availability and a bespoke quote."
      />

      {/* Split layout: reassurance and contact details beside the enquiry form */}
      <section data-ambient-tone="ivory" aria-label="Make an enquiry" className="section-pad">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>With You Throughout</Eyebrow>
              <p className="font-condensed mt-6 text-[2.25rem] leading-[1.06] text-ink sm:text-[2.75rem]">
                “From your first consultation to the final guest farewell, our team guides every detail.”
              </p>

              <a
                href={venue.phone.href}
                className="card-surface group mt-10 flex items-center gap-5 p-6 hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-olive-deep text-gold-champagne transition-all duration-base ease-editorial group-hover:scale-105 group-hover:bg-gold group-hover:text-ink">
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="eyebrow block text-olive">Speak to our team</span>
                  <span className="font-condensed mt-1.5 block text-[2rem] leading-none text-ink">{venue.phone.display}</span>
                </span>
              </a>

              <dl className="mt-8 border-b border-hairline text-[0.9375rem]">
                <div className="flex gap-4 border-t border-hairline py-4">
                  <dt className="flex w-32 shrink-0 items-center gap-3 text-ink">
                    <MapPin size={17} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                    Address
                  </dt>
                  <dd>
                    <address className="not-italic">{venue.address.oneLine}</address>
                  </dd>
                </div>
                <div className="flex gap-4 border-t border-hairline py-4">
                  <dt className="flex w-32 shrink-0 items-center gap-3 text-ink">
                    <Clock size={17} strokeWidth={1.25} className="text-gold" aria-hidden="true" />
                    Hours
                  </dt>
                  <dd>
                    {venue.hours.days}
                    <br />
                    {venue.hours.times}
                  </dd>
                </div>
              </dl>

              <h2 className="eyebrow mt-12 text-olive">What happens next</h2>
              <ol className="mt-5">
                {consultationSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-5 border-t border-hairline py-5 last:border-b">
                    <span aria-hidden="true" className="font-condensed text-[2rem] leading-none text-gold">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-condensed text-[1.5rem] leading-snug text-ink">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div id="enquiry-form" className="scroll-mt-28">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full FAQ accordion, grouped by policy area */}
      <section id="faqs" data-ambient-tone="olive-mist" aria-labelledby="faqs-heading" className="section-pad scroll-mt-16">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Frequently Asked Questions</Eyebrow>
              <SplitHeading id="faqs-heading" as="h2" className="display-lg mt-6" text="Clear answers, before you ask" />
              <p className="mt-6 max-w-sm">
                Our venue policies in full, so you can plan with confidence. If your question is not answered here, call
                us on{" "}
                <a href={venue.phone.href} className="link-sweep font-medium text-ink hover:text-olive">
                  {venue.phone.display}
                </a>
                .
              </p>
              <nav aria-label="FAQ categories" className="mt-9 hidden lg:block">
                <ul className="overflow-hidden border-b border-hairline">
                  {faqCategories.map((category) => (
                    <li key={category.id} className="border-t border-hairline">
                      <Link
                        to={`#faq-${category.id}`}
                        className="group flex items-baseline py-3.5 text-slate transition-colors duration-base ease-editorial hover:text-ink"
                      >
                        <span className="flex items-baseline gap-3 -translate-x-5 transition-transform duration-base ease-editorial group-hover:translate-x-0">
                          <span
                            aria-hidden="true"
                            className="text-gold opacity-0 transition-opacity duration-base ease-editorial group-hover:opacity-100"
                          >
                            →
                          </span>
                          <span className="font-condensed-label text-[0.875rem] font-semibold uppercase tracking-[0.12em]">
                            {category.title}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Reveal>

          <div className="space-y-14 lg:col-span-7 lg:col-start-6 lg:space-y-20">
            {faqCategories.map((category, index) => (
              <Reveal key={category.id}>
                <section id={`faq-${category.id}`} aria-labelledby={`faq-${category.id}-heading`} className="scroll-mt-28">
                  <p className="font-condensed-label text-xs font-semibold tracking-[0.2em] text-gold">0{index + 1}</p>
                  <h3 id={`faq-${category.id}-heading`} className="display-md mb-7 mt-3">
                    {category.title}
                  </h3>
                  <Accordion items={category.faqs} headingLevel="h4" />
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
