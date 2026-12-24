import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { reloadOnceForChunkError } from "./components/common/ErrorBoundary.jsx";

// Automatically recover once if a stale JS chunk 404s right after a new Vercel deploy
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  reloadOnceForChunkError();
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
