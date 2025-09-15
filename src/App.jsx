import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/Home";
import InputForm from "./assets/pages/InputForm";
import Result from "./assets/pages/Result";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-r from-green-100 to-green-200">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form" element={<InputForm />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </Router>
  );
}
