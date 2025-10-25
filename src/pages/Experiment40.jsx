import React from "react";
import { Link } from "react-router-dom";
import { FaHashtag } from "react-icons/fa";

const Experiment40 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 8.2 – Counting Program (1 to 20)
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create a counting program in Scratch that prints numbers from 1 to 20 using loops.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaHashtag /> Steps to Create Counting Program
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Scratch at <a href="https://scratch.mit.edu" className="text-blue-600 underline">https://scratch.mit.edu</a> and click "Create".</li>
            <li>Keep the default Cat sprite or select another sprite.</li>
            <li>Create a variable: 
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Go to Variables → Make a Variable → Name it "counter"</li>
              </ul>
            </li>
            <li>Add the following blocks to the sprite:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>When green flag clicked</b> (Events)</li>
                <li><b>Set [counter] to 1</b> (Variables)</li>
                <li><b>Repeat 20</b> (Control)
                  <ul className="list-disc list-inside ml-5 mt-1">
                    <li>Say [counter] for 1 second (Looks)</li>
                    <li>Change [counter] by 1 (Variables)</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>Click the green flag to run the program. The sprite will display numbers from 1 to 20 sequentially.</li>
          </ol>
        </div>

        {/* Scratch Example Image */}
        <div className="mb-8 text-center">
          <img
            src="https://via.placeholder.com/600x400?text=Scratch+Counting+Program"
            alt="Scratch Counting Program Example"
            className="mx-auto rounded-lg shadow-md"
          />
          <p className="text-gray-600 mt-2 italic">
            Example setup showing the repeat loop and counter variable in Scratch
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

export default Experiment40;

