import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { ProtoSelector } from "./components/ProtoSelector";
import { ThemeProvider, applyInitialTheme } from "./theme/ThemeProvider";

applyInitialTheme();

// Plain root URL (no query string) shows the prototype selector.
// /v1, /v2, and any ?spot= / ?v= test links still open the app.
const isProtoIndex =
  window.location.pathname.replace(/\/+$/, "") === "" &&
  window.location.search === "";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      {isProtoIndex ? <ProtoSelector /> : <App />}
    </ThemeProvider>
  </StrictMode>
);
