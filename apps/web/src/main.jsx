import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import router from "./app/router";
import ToastProvider from "./components/providers/ToastProvider";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  <ToastProvider />
  <RouterProvider router={router} />
</React.StrictMode>
);