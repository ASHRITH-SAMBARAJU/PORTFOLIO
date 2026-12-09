import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const tree = (
  <>
    <App />
    <Analytics />
  </>
);

// The production build ships prerendered HTML (see scripts/prerender.mjs); the dev server does not.
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
