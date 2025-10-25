import React from "react";
import { Link } from "react-router-dom";
import { FaTrafficLight } from "react-icons/fa";

const Experiment38 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 7.4 – Traffic Light Simulator
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create a traffic light simulator in Scratch using conditional statements and variables.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaTrafficLight /> Steps to Build Traffic Light Simulator
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".</li>
            <li>Delete the default Cat sprite by right-clicking or using the trash icon.</li>
            <li>Create a new sprite with a red light using the Paint tool and name the costume "red".</li>
            <li>Duplicate the red costume, fill it with yellow color, and rename it "yellow".</li>
            <li>Duplicate yellow, fill it with green color, and rename it "green".</li>
            <li>Create a variable named <b>LIGHT</b> for all sprites.</li>
            <li>Add the following code blocks:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b> (Events)</li>
                <li><b>Set LIGHT to red</b> (Variables)</li>
                <li><b>Forever</b> (Control)
                  <ul className="list-disc list-inside ml-5 mt-1">
                    <li>If (LIGHT = red) → Switch costume to red → Wait 3 seconds → Set LIGHT to green</li>
                    <li>If (LIGHT = green) → Switch costume to green → Wait 3 seconds → Set LIGHT to yellow</li>
                    <li>If (LIGHT = yellow) → Switch costume to yellow → Wait 2 seconds → Set LIGHT to red</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>Click the green flag to start the traffic light sequence.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Traffic+Light+Simulator"
            alt="Scratch Traffic Light Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing the red, yellow, green costumes and conditional logic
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

export default Experiment38;
