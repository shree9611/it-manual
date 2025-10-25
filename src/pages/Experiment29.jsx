import React from "react";
import { Link } from "react-router-dom";
import { FaPlay, FaCalculator, FaArrowsAltH, FaDivide } from "react-icons/fa";

const Experiment29 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 5.2 – Develop Algorithms and Draw Flowchart for Basic Arithmetic Operations
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to develop an algorithm and a flowchart for basic arithmetic operations: sum, difference, product, and quotient.
        </p>

        {/* Algorithm Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaCalculator /> Algorithm Steps
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Start</li>
            <li>Input two numbers <b>A</b> and <b>B</b></li>
            <li>Calculate <b>Sum = A + B</b></li>
            <li>Calculate <b>Difference = A - B</b></li>
            <li>Calculate <b>Product = A × B</b></li>
            <li>Calculate <b>Quotient = A ÷ B</b> (only if B ≠ 0)</li>
            <li>Display all results: Sum, Difference, Product, Quotient</li>
            <li>Stop</li>
          </ol>
        </div>

        {/* Flowchart */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-green-700 mb-3 flex items-center justify-center gap-2">
            <FaArrowsAltH /> Flowchart
          </h2>
          <img
            src="https://via.placeholder.com/600x400?text=Flowchart+for+Arithmetic+Operations"
            alt="Flowchart for Arithmetic Operations"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">Flowchart representing the algorithm steps</p>
        </div>

        {/* Notes */}
        <div className="mb-6 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaDivide /> Notes
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Ensure B ≠ 0 before performing division to avoid errors.</li>
            <li>Use proper input validation when implementing in code.</li>
            <li>The flowchart helps visualize the sequence of operations clearly.</li>
          </ul>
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

export default Experiment29;
