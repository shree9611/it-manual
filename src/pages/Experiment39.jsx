import React from "react";
import { Link } from "react-router-dom";
import { FaCircle } from "react-icons/fa";

const Experiment39 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 8.1 – Bouncing Ball Animation
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create a simple bouncing ball animation in Scratch using loops and motion blocks.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaCircle /> Steps to Create Bouncing Ball Animation
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".</li>
            <li>Delete the default Cat sprite by right-clicking on it and selecting "Delete".</li>
            <li>Click "Choose a Sprite" → select "Ball" from the sprite library.</li>
            <li>Click on the Code tab for the Ball sprite.</li>
            <li>Add the following blocks:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b> (Events)</li>
                <li><b>Point in direction 45</b> (Motion)</li>
                <li><b>Forever</b> (Control) containing:
                  <ul className="list-disc list-inside ml-5 mt-1">
                    <li>Move 10 steps (Motion)</li>
                    <li>If on edge, bounce (Motion)</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>Click the green flag to run the animation. The ball will move diagonally and bounce off the edges continuously.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Bouncing+Ball+Animation"
            alt="Scratch Bouncing Ball Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing motion and control blocks for the bouncing ball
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

export default Experiment39;
