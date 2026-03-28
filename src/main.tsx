import { ClerkProvider, useAuth } from "@clerk/clerk-react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { requireEnv } from "./lib/env";
import "./styles/index.css";

const convex = new ConvexReactClient(requireEnv("VITE_CONVEX_URL"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClerkProvider publishableKey={requireEnv("VITE_CLERK_PUBLISHABLE_KEY")}>
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  </StrictMode>
);
