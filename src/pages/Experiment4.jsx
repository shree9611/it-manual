import React from "react";
import { Link } from "react-router-dom";

const Experiment4 = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-8 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">
        Experiment 1.4 - Install Application Software (Web Browser & Scratch)
      </h1>

      {/* Google Chrome Installation */}
      <div className="mb-6 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800">Steps to Install Google Chrome:</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Open a pre-installed browser (like Microsoft Edge or Firefox).</li>
          <li>
            Go to <a href="https://www.google.com/chrome" className="text-blue-600 underline">https://www.google.com/chrome</a>
          </li>
          <li>Click on <strong>Download Chrome</strong>.</li>
          <li>After downloading, double-click the setup file.</li>
          <li>Click <strong>Install</strong> and wait for it to finish.</li>
          <li>Open Chrome to verify installation.</li>
        </ol>


      </div>

      {/* Scratch Installation */}
      <div className="mb-6 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-green-800">Steps to Install Scratch Software:</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Open your browser and go to <a href="https://scratch.mit.edu/download" className="text-blue-600 underline">https://scratch.mit.edu/download</a></li>
          <li>Click <strong>Download for Windows</strong>.</li>
          <li>Go to your Downloads folder.</li>
          <li>Double-click the Scratch setup file.</li>
          <li>Choose an install location (Example: Folder named <strong>Arjun</strong>).</li>
          <li>Click <strong>Next → Install</strong>.</li>
          <li>Open Scratch from the selected folder.</li>
        </ol>

         
  
      </div>

      {/* Back Button */}
      <Link
        to="/"
        className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300"
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
};

export default Experiment4;
