import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InputForm() {
  const [form, setForm] = useState({
    soil: "",
    rainfall: "",
    temperature: "",
    slope: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    navigate("/result", { state: form });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Enter Land Details
        </h2>

        <div className="space-y-4">
          {/* Soil */}
          <div>
            <label className="block text-gray-700">Soil Type</label>
            <select
              name="soil"
              value={form.soil}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-green-400"
            >
              <option value="">Select</option>
              <option value="clay">Clay</option>
              <option value="sandy">Sandy</option>
              <option value="loamy">Loamy</option>
            </select>
          </div>

          {/* Rainfall */}
          <div>
            <label className="block text-gray-700">Rainfall</label>
            <select
              name="rainfall"
              value={form.rainfall}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-green-400"
            >
              <option value="">Select</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Temperature */}
          <div>
            <label className="block text-gray-700">Temperature</label>
            <select
              name="temperature"
              value={form.temperature}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-green-400"
            >
              <option value="">Select</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Slope */}
          <div>
            <label className="block text-gray-700">Land Slope</label>
            <select
              name="slope"
              value={form.slope}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-green-400"
            >
              <option value="">Select</option>
              <option value="flat">Flat</option>
              <option value="gentle">Gentle</option>
              <option value="steep">Steep</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Get Recommendation
        </button>
      </div>
    </div>
  );
}
