import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { AudienceProvider } from "./contexts/AudienceContext";
import { ThemeProvider } from "./contexts/ThemeContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AudienceProvider>
        <App />
      </AudienceProvider>
    </ThemeProvider>
  </StrictMode>
);
