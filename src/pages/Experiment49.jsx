import React from "react";



// Import the missing icon
import { FaRobot } from "react-icons/fa";

// Import Link from react-router-dom
import { Link } from "react-router-dom";

const Experiment49= () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 12.1 – Exploring Different AI Models
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll explore multiple AI models like ChatGPT, Claude, and Gemini to compare their responses to the same prompt.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaRobot /> Steps to Explore AI Models
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            <li>
              Open the websites for the following AI models:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>
                  <a href="https://chat.openai.com/" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">ChatGPT</a>
                </li>
                <li>
                  <a href="https://claude.ai/" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">Claude</a>
                </li>
                <li>
                  <a href="https://gemini.google.com" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">Gemini (formerly Bard)</a>
                </li>
              </ul>
            </li>

            <li>Create an account if required. You may use your school email if permitted.</li>

            <li>Ask each AI the same basic prompt, for example: <b>"Explain how rain is formed in simple words."</b></li>

            <li>Observe and note differences in:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Response length</li>
                <li>Language complexity</li>
                <li>Examples used</li>
                <li>Formatting (bullets, paragraphs, etc.)</li>
              </ul>
            </li>

            <li>Compare which AI provides the clearest, simplest, or most detailed explanation based on your observations.</li>
          </ol>
        </div>

        {/* Example Image Placeholder */}
        <div className="mb-8 text-center">
          
          <p className="text-gray-600 mt-2 italic">
            Example comparison of responses from different AI models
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

export default Experiment49;
