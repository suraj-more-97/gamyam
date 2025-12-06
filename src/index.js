import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // keep if present

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
