import React from "react";
import { Link } from "react-router-dom";
import { FaSmile, FaQuestionCircle } from "react-icons/fa";

const Experiment34 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 6.4 – Interactive Greeting App
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll develop a simple greeting app in Scratch that responds to user input.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaSmile /> Steps to Create an Interactive Greeting App
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".</li>
            <li>Keep the default Cat sprite or select any other character sprite.</li>
            <li>Optional: Add a backdrop to make the project visually appealing.</li>
            <li>Add the following blocks to the sprite:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b></li>
                <li><b>Ask [What's your name?] and wait</b> <span className="text-blue-600">(Sensing Category)</span></li>
                <li><b>Say [Join "Hello, " answer]</b> <span className="text-purple-600">(Operators: Join block, Sensing: answer block)</span></li>
              </ul>
            </li>
            <li>Click the green flag to run the program.</li>
            <li>The sprite will ask for the user's name and then greet the user with a personalized message.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Interactive+Greeting+Setup"
            alt="Scratch Greeting App Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing Ask and Join blocks in Scratch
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

export default Experiment34;
