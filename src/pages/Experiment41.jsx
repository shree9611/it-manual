import React from "react";
import { Link } from "react-router-dom";
import { FaGamepad } from "react-icons/fa";

const Experiment41 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 8.3 – Chick and Egg Game
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create a simple game in Scratch where a chick jumps over eggs and scores points.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaGamepad /> Steps to Create the Chick and Egg Game
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Select the <b>Chick</b> sprite and the <b>Egg</b> sprite from the Scratch sprite library.</li>
            <li>Choose a <b>Blue Sky</b> backdrop from the backdrop library.</li>
            <li>Add a <b>when green flag clicked</b> block to the chick:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Use <b>go to x: 169 y: 116</b> to set the starting position.</li>
                <li>Use <b>set score to 0</b> to initialize the score.</li>
              </ul>
            </li>
            <li>Add a script to the chick for jumping when the space key is pressed:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Use <b>when space key pressed</b> block.</li>
                <li>Add <b>start sound Chirp</b> to play a sound.</li>
                <li>Use <b>repeat 10 change y by 10</b> to move the chick up.</li>
                <li>Use <b>repeat 10 change y by 10</b> to move the chick down.</li>
                <li>Add <b>change score by 1</b> to increase the score after each jump.</li>
              </ul>
            </li>
            <li>Add a <b>when green flag clicked</b> block to the egg:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Use a <b>forever</b> loop to keep the egg moving.</li>
                <li>Inside the loop: <b>go to x: 226 y: 137</b> and <b>glide 3 secs to x: -230 y: 138</b>.</li>
              </ul>
            </li>
            <li>Add another <b>when green flag clicked</b> block to the egg for collision detection:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Use <b>wait until touching Chick</b> to check collision.</li>
                <li>Use <b>stop all</b> to stop the game when a collision happens.</li>
              </ul>
            </li>
            <li>Click the green flag to run the game. The chick jumps over moving eggs and scores points until it collides with an egg.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Chick+Egg+Game"
            alt="Chick and Egg Game Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing the chick, egg, and scripts in Scratch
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

export default Experiment41;
