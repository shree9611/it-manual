import React from "react";
import { Link } from "react-router-dom";
import { FaProjectDiagram } from "react-icons/fa";

const Experiment32 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 6.2 – Design a Flowchart for a Real-World Task
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to create a flowchart to represent the process of making a cup of tea.
        </p>

        {/* Flowchart Steps */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaProjectDiagram /> Flowchart Steps
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Start</li>
            <li>Boil water</li>
            <li>Add tea leaves or tea bag</li>
            <li>Wait for tea to brew</li>
            <li>Add milk and sugar (optional)</li>
            <li>Is tea ready? → Yes/No</li>
            <li>Pour into cup</li>
            <li>End</li>
          </ol>
        </div>

        {/* Flowchart Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Flowchart+Example"
            alt="Flowchart of Making Tea"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Sample flowchart illustrating the steps for making a cup of tea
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

export default Experiment32;
