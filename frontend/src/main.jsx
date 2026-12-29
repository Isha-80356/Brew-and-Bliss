import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom"; // এখানে BrowserRouter-এর বদলে HashRouter লিখবে
import "./index.css";
import App from "./App.jsx";
import { StoreProvider } from "./context/StoreContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </StrictMode>
);