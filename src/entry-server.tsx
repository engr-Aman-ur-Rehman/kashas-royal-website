import { StrictMode, Suspense } from "react";
import { renderToString } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import TheVenue from "@/pages/TheVenue";
import EventsPackages from "@/pages/EventsPackages";
import Gallery from "@/pages/Gallery";
import VisitUs from "@/pages/VisitUs";
import Enquire from "@/pages/Enquire";
import NotFound from "@/pages/NotFound";
import { routes } from "@/data/venueData";

/**
 * Synchronous server-side render entry used exclusively at build time by
 * `scripts/prerender.mjs` to emit real, populated static HTML + per-route
 * `<head>` SEO tags for every public route in `dist/`.
 */
export function render(url: string): { html: string; head: string } {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <MotionConfig reducedMotion="user">
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path={routes.home} element={<Home />} />
                  <Route path={routes.venue} element={<TheVenue />} />
                  <Route path={routes.events} element={<EventsPackages />} />
                  <Route path={routes.gallery} element={<Gallery />} />
                  <Route path={routes.visit} element={<VisitUs />} />
                  <Route path={routes.enquire} element={<Enquire />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Suspense>
          </MotionConfig>
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );

  const { helmet } = helmetContext;
  const head = helmet
    ? [
        helmet.title.toString(),
        helmet.priority.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join("\n    ")
    : "";

  return { html, head };
}
