import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSortNumericDown, FaArrowCircleUp } from "react-icons/fa";

const Experiment36 = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const handleCheckLargest = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    const c = parseFloat(num3);

    if (a > b && a > c) {
      setResult("Number 1 is the largest");
    } else if (b > a && b > c) {
      setResult("Number 2 is the largest");
    } else if (c > a && c > b) {
      setResult("Number 3 is the largest");
    } else {
      setResult("Two or more numbers are equal and largest");
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 7.2 – Find the Largest of 3 Numbers
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll implement a program to check which number is the largest among three numbers.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaSortNumericDown /> Steps to Determine the Largest Number
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Ask the user to enter three numbers: num1, num2, num3.</li>
            <li>Compare the numbers:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>If num1 is greater than both num2 and num3, display "num1 is largest".</li>
                <li>If num2 is greater than both num1 and num3, display "num2 is largest".</li>
                <li>If num3 is greater than both num1 and num2, display "num3 is largest".</li>
              </ul>
            </li>
            <li>End the program.</li>
          </ol>
        </div>

        {/* Interactive Section */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaArrowCircleUp /> Try It Yourself
          </h2>
          <div className="flex flex-col gap-3 max-w-sm mx-auto">
            <input
              type="number"
              placeholder="Enter Number 1"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              className="p-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Enter Number 2"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              className="p-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Enter Number 3"
              value={num3}
              onChange={(e) => setNum3(e.target.value)}
              className="p-2 border rounded-lg"
            />
            <button
              onClick={handleCheckLargest}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
            >
              Check Largest
            </button>
          </div>
          {result && (
            <p className="mt-4 text-center text-xl font-semibold text-gray-800">
              Result: {result}
            </p>
          )}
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

export default Experiment36;
