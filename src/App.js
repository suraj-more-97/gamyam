import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Productlist from "./components/Productlist";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Productlist />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
