// main.jsx
// This is the entry point of the React app
// It wraps the whole app in AuthProvider so auth state is available everywhere

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* AuthProvider wraps App so every component can access auth info */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
