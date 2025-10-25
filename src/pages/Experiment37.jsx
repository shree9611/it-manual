
// Import React (if not already)
import React from "react";

// Import the icon you are using
import { FaBookOpen } from "react-icons/fa";

// Import Link from react-router-dom
import { Link } from "react-router-dom";




const Experiment37 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 7.3 – Interactive Story with Decision-Making
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create a simple interactive story in Scratch where the user makes decisions that affect the outcome.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaBookOpen /> Steps to Create an Interactive Story
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>
              Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".
            </li>
            <li>
              Keep the default Cat sprite or choose any character sprite (person, animal, fantasy character).
            </li>
            <li>
              Go to the "Code" tab for the selected sprite.
            </li>
            <li>
              Add the following blocks to tell your story:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b> (Events)</li>
                <li><b>Say "You are walking in a forest" for 2 seconds</b> (Looks)</li>
                <li><b>Say "Do you want to go left? (yes/no)" and wait</b> (Sensing)</li>
                <li>
                  <b>If &lt; answer = "yes" &gt; then</b> (Control + Operators)
                  <ul className="list-disc list-inside ml-5 mt-1">
                    <li>Say "You meet a friendly fox!" for 2 seconds</li>
                  </ul>
                </li>
                <li>
                  <b>Else</b>
                  <ul className="list-disc list-inside ml-5 mt-1">
                    <li>Say "You find a hidden treasure!" for 2 seconds</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>Click the green flag to run the story and make a choice.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Interactive+Story+Setup"
            alt="Scratch Interactive Story Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing If-Else decision logic in Scratch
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

export default Experiment37;
