import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { User } from "./context/Context.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <User.Provider value={null} >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </User.Provider>
  </StrictMode>,
);
