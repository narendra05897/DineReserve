import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#12181f",
              color: "#faf8f4",
              fontSize: "14px",
              borderRadius: "12px",
              padding: "10px 16px",
            },
            success: { iconTheme: { primary: "#f8501c", secondary: "#faf8f4" } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
);
