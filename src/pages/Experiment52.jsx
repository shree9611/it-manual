import React from "react";
import { Link } from "react-router-dom";
import { FaListUl, FaBrain, FaBalanceScale } from "react-icons/fa";

const Experiment52 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 12.4 – Structured vs. Unstructured Prompts
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how structured prompts guide AI to 
          produce more organized and detailed responses compared to 
          unstructured prompts.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaListUl /> Steps to Perform the Experiment
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            <li>
              Use two types of prompts on the same topic:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Unstructured: <b>"Tell me about pollution."</b></li>
                <li>Structured: <b>"List 5 causes of air pollution and suggest 3 ways to reduce it."</b></li>
              </ul>
            </li>
            <li>
              Compare both AI responses based on:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Organization of the response</li>
                <li>Depth of information</li>
                <li>Clarity and usefulness</li>
              </ul>
            </li>
            <li>
              Repeat this activity on <b>two or three different topics</b> such as water pollution, 
              deforestation, or climate change.
            </li>
          </ol>
        </div>

        {/* Comparison Table */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaBalanceScale /> Example Comparison
          </h3>

          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                <th className="border px-4 py-2 text-left">Prompt Type</th>
                <th className="border px-4 py-2 text-left">Example Prompt</th>
                <th className="border px-4 py-2 text-left">AI Response Characteristics</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Unstructured</td>
                <td className="border px-4 py-2">“Tell me about pollution.”</td>
                <td className="border px-4 py-2">
                  General overview; lacks structure, random examples, 
                  not focused on specific types or causes.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Structured</td>
                <td className="border px-4 py-2">
                  “List 5 causes of air pollution and suggest 3 ways to reduce it.”
                </td>
                <td className="border px-4 py-2">
                  Well-organized with numbered points, includes clear 
                  causes and solutions, concise and informative.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Unstructured</td>
                <td className="border px-4 py-2">“Tell me about deforestation.”</td>
                <td className="border px-4 py-2">
                  Vague explanation with no subtopics or detailed causes.
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Structured</td>
                <td className="border px-4 py-2">
                  “Explain 4 major causes of deforestation and its 3 main effects on wildlife.”
                </td>
                <td className="border px-4 py-2">
                  Clear headings, bullet points, and direct relevance to the question.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Observation Section */}
        <div className="mb-6 p-5 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
          <h3 className="text-xl font-semibold text-yellow-700 mb-2 flex items-center gap-2">
            <FaBrain /> Observation
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Structured prompts produce more detailed, well-formatted, and 
            relevant outputs. Unstructured prompts often lead to vague or 
            generic responses. The clearer and more specific your prompt, 
            the better the AI’s performance.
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

export default Experiment52;
