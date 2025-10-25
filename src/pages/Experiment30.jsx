import React from "react";
import { Link } from "react-router-dom";
import { FaRuler, FaWeight, FaArrowsAltH } from "react-icons/fa";

const Experiment30 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 5.3 – Develop Algorithms and Flowcharts for Metric Conversions
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to develop algorithms and flowcharts for basic metric conversions like cm to m, kg to g, m to km, and g to kg.
        </p>

        {/* Algorithm: cm to m */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaRuler /> Algorithm: Centimeters to Meters
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Start</li>
            <li>Input length in centimeters (<b>cm</b>)</li>
            <li>Calculate meters: <b>m = cm / 100</b></li>
            <li>Display result <b>m</b></li>
            <li>Stop</li>
          </ol>
        </div>

        {/* Algorithm: kg to g */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaWeight /> Algorithm: Kilograms to Grams
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Start</li>
            <li>Input weight in kilograms (<b>kg</b>)</li>
            <li>Calculate grams: <b>g = kg × 1000</b></li>
            <li>Display result <b>g</b></li>
            <li>Stop</li>
          </ol>
        </div>

        {/* Additional Conversions */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 mb-2">
            Additional Conversions
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Meters to Kilometers: <b>km = m / 1000</b></li>
            <li>Grams to Kilograms: <b>kg = g / 1000</b></li>
          </ul>
        </div>

        {/* Flowchart Placeholder */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center justify-center gap-2">
            <FaArrowsAltH /> Flowcharts
          </h2>
          <img
            src="https://via.placeholder.com/600x400?text=Flowchart+for+Metric+Conversions"
            alt="Flowchart for Metric Conversions"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Flowcharts representing the metric conversion algorithms
          </p>
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            ⬅ Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Experiment30;
