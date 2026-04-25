import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Seo from "./components/Seo.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Seo />
    <App />
  </StrictMode>
);
