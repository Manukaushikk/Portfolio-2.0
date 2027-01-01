import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/app/App";
import "@fontsource-variable/archivo/wdth.css";
import "../tokens.css";
import "./index.css";
import "@/styles/controls.css";
import "lenis/dist/lenis.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
