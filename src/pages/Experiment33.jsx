import React from "react";
import { Link } from "react-router-dom";
import { FaGamepad, FaPlusCircle } from "react-icons/fa";

const Experiment33 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 6.3 – Create a Score Counter for a Simple Game
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll learn how to create a score counter in Scratch that increases every time a sprite is clicked.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaGamepad /> Steps to Create a Score Counter
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".</li>
            <li>Delete the default cat sprite if needed and choose a new sprite (e.g., Apple, Ball).</li>
            <li>Go to the <b>Variables</b> category.</li>
            <li>Click <b>"Make a Variable"</b> and name it <b>Score</b>.</li>
            <li>Add the following blocks to the sprite:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b> → <b>set Score to 0</b></li>
                <li><b>When this sprite clicked</b> → <b>change Score by 1</b></li>
              </ul>
            </li>
            <li>Click the green flag above the stage to run the code.</li>
            <li>Every time the sprite is clicked, the score increases by 1.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Score+Counter+Setup"
            alt="Scratch Score Counter Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing the sprite and score blocks in Scratch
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

export default Experiment33;
