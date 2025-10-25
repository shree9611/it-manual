import React from "react";
import { Link } from "react-router-dom";
import { FaGoogle, FaMicrosoft } from "react-icons/fa";

const Experiment45 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 9.4 – Create Online Forms and Surveys
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll learn to create online forms and surveys using Google Forms and Microsoft Forms to capture data efficiently.
        </p>

        {/* Google Forms */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2 flex items-center gap-2">
            <FaGoogle /> Using Google Forms
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Visit <a href="https://forms.google.com" className="text-blue-600 underline">https://forms.google.com</a>.</li>
            <li>Click "Blank Form".</li>
            <li>Set a title, e.g., "Student Feedback Form".</li>
            <li>Add fields:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Name (Short answer)</li>
                <li>Department (Dropdown)</li>
                <li>Phone Number (Short answer)</li>
                <li>Address (Paragraph)</li>
              </ul>
            </li>
            <li>Click "Settings" to enable email collection or limit to 1 response.</li>
            <li>Click "Send" → Share via link or email.</li>
            <li>Responses are automatically saved and can be linked to Google Sheets.</li>
          </ol>
        </div>

        {/* Microsoft Forms */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaMicrosoft /> Using Microsoft Forms
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Visit <a href="https://forms.office.com" className="text-blue-600 underline">https://forms.office.com</a> and sign in with your Microsoft account.</li>
            <li>Click "New Form".</li>
            <li>Add questions using text, choices, ratings, etc.</li>
            <li>Click "Share" to copy the link and distribute it.</li>
            <li>View and download responses from the "Responses" tab.</li>
          </ol>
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

export default Experiment45;
