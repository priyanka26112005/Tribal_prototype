import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <h1 className="text-4xl font-bold text-green-800 mb-4">
        🌱 AI-Powered Crop Planner
      </h1>
      <p className="text-lg text-gray-700 max-w-xl mb-8">
        Discover the best crops for your land based on soil type, rainfall, and
        temperature. Improve yield and ensure sustainable farming.
      </p>
      <button
        onClick={() => navigate("/form")}
        className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition"
      >
        Start Planning
      </button>
    </div>
  );
}
