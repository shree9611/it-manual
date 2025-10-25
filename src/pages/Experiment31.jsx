import React from "react";
import { Link } from "react-router-dom";
import { FaPlay, FaArrowRight } from "react-icons/fa";

const Experiment31 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 6.1 – Create a Simple Animated Sequence in Scratch
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to make a sprite move and display a message in Scratch using basic blocks from the Events, Motion, and Looks palettes.
        </p>

        {/* Step-by-Step Instructions */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaPlay /> Steps to Create the Animation
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch: Visit <a href="https://scratch.mit.edu" target="_blank" className="text-indigo-600 underline">https://scratch.mit.edu</a> and click "Create" to start a new project.</li>
            <li>Drag a block from the Events palette (yellow): <b>when green flag clicked</b>.</li>
            <li>Drag a block from the Motion palette (blue): <b>move 10 steps</b> and attach it below the previous block.</li>
            <li>Drag a block from the Looks palette (purple): <b>say "Hello!" for 2 seconds</b> and attach it below the motion block.</li>
            <li>Click the green flag above the stage to run the code and see your sprite move and say "Hello!"</li>
          </ol>
        </div>

        {/* Image Section */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x350?text=Scratch+Sprite+Animation"
            alt="Scratch Sprite Animation Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example of a sprite moving and displaying a message in Scratch
          </p>
        </div>

        {/* Video Section */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center justify-center gap-2">
            <FaArrowRight /> Tutorial Video
          </h2>
          <div className="my-4 aspect-video overflow-hidden rounded-lg shadow-md">
          
          </div>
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

export default Experiment31;
