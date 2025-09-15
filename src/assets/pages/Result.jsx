import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { soil, rainfall, temperature } = location.state || {};

  let crops = [];

  if (soil === "clay" && rainfall === "high") {
    crops = ["Rice", "Sugarcane"];
  } else if (soil === "sandy" && temperature === "high") {
    crops = ["Millets", "Groundnut"];
  } else if (soil === "loamy" && rainfall === "medium") {
    crops = ["Wheat", "Maize", "Vegetables"];
  } else {
    crops = ["Pulses", "Mixed Vegetables"];
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg text-center">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          🌾 Recommended Crops
        </h2>
        <p className="text-gray-600 mb-6">
          Based on <b>{soil}</b> soil, <b>{rainfall}</b> rainfall, and{" "}
          <b>{temperature}</b> temperature.
        </p>

        <ul className="space-y-2">
          {crops.map((crop, index) => (
            <li
              key={index}
              className="p-3 bg-green-100 rounded-md text-green-800 font-medium"
            >
              {crop}
            </li>
          ))}
        </ul>

        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
