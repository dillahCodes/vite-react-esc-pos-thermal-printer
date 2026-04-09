import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ConnectionTypeProvider } from "./context/connection-type.context.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConnectionTypeProvider>
      <App />
    </ConnectionTypeProvider>
  </StrictMode>
);
