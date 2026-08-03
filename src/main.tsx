import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Элемент с id="root" не найден');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);