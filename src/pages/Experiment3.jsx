import React from "react";
import { Link } from "react-router-dom";

const Experiment3 = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-8 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
        Experiment 1.3 - Basic Folder / File Operations (GUI Based)
      </h1>

      <p className="mb-6">
        This experiment explains how to create folders and files using the Graphical User Interface (GUI) in Windows Operating System.
      </p>

      {/* Create Folder Section */}
      <div className="mb-6 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800">
          Steps to Create a Folder:
        </h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Right-click on the desktop or inside any drive.</li>
          <li>Click on <strong>New → Folder</strong>.</li>
          <li>Type a name for the folder (Example: <strong>MyFolder</strong>) and press Enter.</li>
        </ol>
  
      </div>

      {/* Create File Section */}
      <div className="mb-6 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-green-800">
          Steps to Create a Text File:
        </h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Right-click inside the folder or on desktop.</li>
          <li>Click on <strong>New → Text Document</strong>.</li>
          <li>Type a name (Example: <strong>notes.txt</strong>) and press Enter.</li>
          <li>Double-click the file to open it. Write something and press <strong>Ctrl + S</strong> to save.</li>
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

export default Experiment3;
