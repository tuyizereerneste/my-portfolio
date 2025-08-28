import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import '@fortawesome/fontawesome-free/css/all.min.css';


const appElement = document.getElementById("app");
if (appElement) {
  createRoot(appElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  console.error("App element not found");
}
