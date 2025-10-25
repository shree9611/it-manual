import React from "react";
import { Link } from "react-router-dom";
import { FaRobot, FaSearch } from "react-icons/fa";

const Experiment50 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 12.2 – Testing Basic Prompts and Analyzing Responses
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you will test how AI models respond to slightly different prompts 
          and analyze how their tone, detail, and accuracy change based on wording and target audience.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-2 flex items-center gap-2">
            <FaRobot /> Steps to Perform the Experiment
          </h2>

          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            <li>
              Ask a simple question like:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>"Tell me about the solar system."</b></li>
                <li><b>"What is the Internet?"</b></li>
              </ul>
            </li>

            <li>
              Vary the wording slightly and ask again:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>"Explain the solar system to a 5th-grade student."</b></li>
                <li><b>"Give a short explanation of the Internet with examples."</b></li>
              </ul>
            </li>

            <li>
              Record each output and analyze the differences:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>How the AI changed tone or level of detail</li>
                <li>Which version gave more accurate or useful results</li>
                <li>Whether the AI adapted to the target audience correctly</li>
              </ul>
            </li>
          </ol>
        </div>

        {/* Analysis Table */}
        <div className="overflow-x-auto mb-8">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                <th className="border px-4 py-2 text-left">Prompt</th>
                <th className="border px-4 py-2 text-left">AI Response Summary</th>
                <th className="border px-4 py-2 text-left">Tone/Detail</th>
                <th className="border px-4 py-2 text-left">Remarks</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">Tell me about the solar system.</td>
                <td className="border px-4 py-2">Detailed, factual explanation of planets and orbits.</td>
                <td className="border px-4 py-2">Formal, informative</td>
                <td className="border px-4 py-2">Good for general understanding.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">Explain the solar system to a 5th-grade student.</td>
                <td className="border px-4 py-2">Simpler words, examples like “planets going around the Sun.”</td>
                <td className="border px-4 py-2">Friendly, simplified</td>
                <td className="border px-4 py-2">Better suited for young learners.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">What is the Internet?</td>
                <td className="border px-4 py-2">Technical explanation with networks and data transfer.</td>
                <td className="border px-4 py-2">Neutral, factual</td>
                <td className="border px-4 py-2">Precise but may be too advanced for beginners.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2">Give a short explanation of the Internet with examples.</td>
                <td className="border px-4 py-2">Concise with relatable examples (Google, YouTube, etc.)</td>
                <td className="border px-4 py-2">Simple, practical</td>
                <td className="border px-4 py-2">Clear and easy to understand.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Observation Section */}
        <div className="mb-6 p-5 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
          <h3 className="text-xl font-semibold text-yellow-700 mb-2 flex items-center gap-2">
            <FaSearch /> Observation
          </h3>
          <p className="text-gray-700 leading-relaxed">
            The experiment shows that slight changes in prompt wording can significantly affect 
            how AI tailors its tone, vocabulary, and level of detail. When the audience is 
            specified (like a 5th grader), the AI simplifies explanations and adds examples. 
            Clear, focused prompts generally produce the best results.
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

export default Experiment50;
