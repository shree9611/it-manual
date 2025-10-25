import React from "react";
import { Link } from "react-router-dom";
import { FaCalculator, FaArrowsAltH } from "react-icons/fa";

const Experiment35 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 7.1 – Comparison of Two Numbers
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll develop a simple program to compare two numbers and display which one is greater or if they are equal.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaCalculator /> Steps to Compare Two Numbers
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Start the program.</li>
            <li>Input two numbers: <b>A</b> and <b>B</b>.</li>
            <li>Compare the numbers:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>If <b>A &gt; B</b>, display "A is greater".</li>
                <li>If <b>B &gt; A</b>, display "B is greater".</li>
                <li>If <b>A === B</b>, display "Both numbers are equal".</li>
              </ul>
            </li>
            <li>End the program.</li>
          </ol>
        </div>

        {/* Code Example */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaArrowsAltH /> Sample JavaScript Code
          </h2>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-gray-800">
{`let A = parseFloat(prompt("Enter the first number (A):"));
let B = parseFloat(prompt("Enter the second number (B):"));

if (A > B) {
  alert("A is greater");
} else if (B > A) {
  alert("B is greater");
} else {
  alert("Both numbers are equal");
}`}
          </pre>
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

export default Experiment35;
