import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { UserProvider } from "./context/UserContext.jsx";
import { ChatProvider } from "./context/ChatContext.jsx";

// Use Vite environment variable VITE_SERVER in production, fallback to localhost for development
// Trim any trailing slashes so `${server}/api/...` doesn't produce `//api/...`
const rawServer = import.meta.env.VITE_SERVER || "http://localhost:5000";
export const server = rawServer.replace(/\/+$/g, "");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>
      <ChatProvider>
        <App />
      </ChatProvider>
    </UserProvider>
  </React.StrictMode>
);