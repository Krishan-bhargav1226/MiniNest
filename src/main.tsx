import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./index.css";

const root = document.getElementById("root");

if (!root) {
  document.body.textContent = "MiniNest failed to start (missing #root).";
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
