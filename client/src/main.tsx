// packages
import { Toaster } from "sonner";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// local modules
import "@/index.css";
import App from "@/App.tsx";
import { QueryContextProvider, ThemeContextProvider } from "@/providers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeContextProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <QueryContextProvider>
        <Toaster />
        <App />
      </QueryContextProvider>
    </ThemeContextProvider>
  </StrictMode>,
);
