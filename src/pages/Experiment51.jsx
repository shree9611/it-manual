import React from "react";
import { Link } from "react-router-dom";
import { FaPenFancy, FaArrowRight, FaLightbulb } from "react-icons/fa";

const Experiment51 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 12.3 – Improving Weak Prompts
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you’ll learn how to transform weak AI prompts into 
          strong, detailed ones by adding focus, audience, tone, and format. 
          This helps AI tools generate more relevant and useful outputs.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaPenFancy /> Steps to Perform the Experiment
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            <li>
              Identify <b>weak prompts</b> such as:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>"Write something about nature."</li>
                <li>"Talk about energy."</li>
              </ul>
            </li>
            <li>
              Rewrite the prompts to include:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Topic focus</li>
                <li>Audience</li>
                <li>Format</li>
                <li>Length or tone</li>
              </ul>
            </li>
            <li>
              Input both versions into an AI model (like ChatGPT or Gemini) 
              and <b>compare the results</b> to analyze how better prompts 
              improve clarity and quality.
            </li>
          </ol>
        </div>

        {/* Example Comparison */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaArrowRight /> Example Comparison
          </h3>

          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                <th className="border px-4 py-2 text-left">Prompt Type</th>
                <th className="border px-4 py-2 text-left">Prompt</th>
                <th className="border px-4 py-2 text-left">AI Response Quality</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Weak Prompt</td>
                <td className="border px-4 py-2">
                  “Write something about energy.”
                </td>
                <td className="border px-4 py-2">
                  The response is vague, unfocused, and lacks structure.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Improved Prompt</td>
                <td className="border px-4 py-2">
                  “Write a 100-word paragraph explaining renewable sources 
                  of energy to school students.”
                </td>
                <td className="border px-4 py-2">
                  The response is clear, age-appropriate, structured, and informative.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Weak Prompt</td>
                <td className="border px-4 py-2">
                  “Write something about nature.”
                </td>
                <td className="border px-4 py-2">
                  The AI generates general sentences without focus.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Improved Prompt</td>
                <td className="border px-4 py-2">
                  “Write a short poem about the beauty of forests in a calm and peaceful tone.”
                </td>
                <td className="border px-4 py-2">
                  The response becomes creative, focused, and matches the requested style.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Observation Section */}
        <div className="mb-6 p-5 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
          <h3 className="text-xl font-semibold text-yellow-700 mb-2 flex items-center gap-2">
            <FaLightbulb /> Observation
          </h3>
          <p className="text-gray-700 leading-relaxed">
            The experiment shows that adding clear instructions, audience, tone, and 
            format helps AI generate more accurate, creative, and relevant results. 
            Well-structured prompts improve the output quality significantly.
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

export default Experiment51;

