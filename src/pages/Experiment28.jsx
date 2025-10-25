import React from "react";
import { Link } from "react-router-dom";
import { FaDesktop, FaUser, FaPalette, FaCode, FaPlay, FaMusic } from "react-icons/fa";

const Experiment28 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 5.1 – Explore the Interface of the Block Coding Tool (Scratch)
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment introduces the main components of the Scratch block coding interface.
        </p>

        {/* Stage Area */}
        <div className="mb-6 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaDesktop /> Stage Area
          </h2>
          <p className="text-gray-700">
            The stage area is where the output of your program is displayed. You can see your sprites move or react as per your code.
          </p>
        </div>

        {/* Sprite Area */}
        <div className="mb-6 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaUser /> Sprite Area
          </h2>
          <p className="text-gray-700">
            This section shows the current sprite you are coding. You can add, remove, or select sprites from here.
          </p>
        </div>

        {/* Block Palette */}
        <div className="mb-6 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaPalette /> Block Palette (Toolbox)
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Motion (move, turn)</li>
            <li>Looks (say, change color)</li>
            <li>Sound (play sound)</li>
            <li>Events (when flag clicked, when key pressed)</li>
            <li>Control (repeat, if-else)</li>
            <li>Operators (math and logic)</li>
          </ul>
          <p className="mt-2 text-gray-700">
            Blocks are color-coded based on their category.
          </p>
        </div>

        {/* Script Area */}
        <div className="mb-6 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCode /> Script Area (Coding Area)
          </h2>
          <p className="text-gray-700">
            Drag and drop blocks to build your program. Connect blocks like puzzle pieces to create a sequence of actions.
          </p>
        </div>

        {/* Toolbar / Menu */}
        <div className="mb-6 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2 mb-2">
            <FaPlay /> Toolbar / Menu Bar
          </h2>
          <p className="text-gray-700">
            Provides options such as saving/loading projects, changing language, or accessing tutorials.
          </p>
        </div>

        {/* Backdrop and Sounds */}
        <div className="mb-6 p-5 border-l-4 border-teal-500 bg-teal-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-teal-700 flex items-center gap-2 mb-2">
            <FaMusic /> Backdrop and Sounds
          </h2>
          <p className="text-gray-700">
            Change the stage background and add sound effects or music to enhance your project.
          </p>
        </div>

        {/* Activity Example */}
        <div className="mb-6 p-5 border-l-4 border-gray-500 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 mb-2">
            Activity Example
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch or any block-based coding tool.</li>
            <li>Drag a <b>"when green flag clicked"</b> block into the script area.</li>
            <li>Add a <b>"move 10 steps"</b> block below it.</li>
            <li>Click the green flag – your sprite will move!</li>
            <li>This demonstrates sequencing and block connections.</li>
          </ol>
        </div>

        {/* Image Placeholder */}
        <div className="mb-6 text-center">
          <img
            src="https://via.placeholder.com/600x300?text=Scratch+Interface+Screenshot"
            alt="Scratch Interface"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">Screenshot of Scratch Interface</p>
        </div>

        {/* Video Section */}
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800 text-center">
          Watch Tutorial Video
        </h2>
        <div className="my-4 aspect-video overflow-hidden rounded-lg shadow-md">
          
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

export default Experiment28;
