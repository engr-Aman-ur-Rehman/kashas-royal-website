import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import { routes } from "@/data/venueData";

const TheVenue = lazy(() => import("@/pages/TheVenue"));
const EventsPackages = lazy(() => import("@/pages/EventsPackages"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const VisitUs = lazy(() => import("@/pages/VisitUs"));
const Enquire = lazy(() => import("@/pages/Enquire"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function App() {
  return (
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
  );
}
