import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

// Trusted Types default policy — lets the strict CSP (`require-trusted-types-for
// 'script'`) stay enforced without breaking React / AOS DOM writes. Values pass
// through unchanged; this is bundled app code, so it's covered by `script-src 'self'`.
if (typeof window !== "undefined" && window.trustedTypes?.createPolicy) {
  try {
    window.trustedTypes.createPolicy("default", {
      createHTML: (s) => s,
      createScript: (s) => s,
      createScriptURL: (s) => s,
    });
  } catch {
    /* a "default" policy already exists — nothing to do */
  }
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
