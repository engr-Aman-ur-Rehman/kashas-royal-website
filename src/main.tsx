import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import App from "./App";
import "./index.css";

const rootEl = document.getElementById("root")!;
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
const prerenderedRoute = rootEl.getAttribute("data-prerendered-route");

if (rootEl.hasChildNodes() && prerenderedRoute === normalizedPath) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
