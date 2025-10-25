import React from "react";
import { Link } from "react-router-dom";
import osDetails from "../assets/os-details.png"; // ✅ Import your image here

const Experiment2 = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-8 leading-relaxed">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
        Experiment 1.2 - Identify the Operating System and Hardware Specifications of a Computer
      </h1>

      {/* Introduction */}
      <p className="mb-6 text-gray-700">
        In this experiment, we will learn how to check the Operating System (OS)
        version and hardware specifications of a computer. Understanding this
        helps us know our computer’s capabilities and choose compatible software.
      </p>

      {/* OS Detection Section */}
      <div className="mb-6 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800">
          Steps to Find Operating System (OS) Details:
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Press <b>Windows Key + R</b> to open the Run dialog.</li>
          <li>Type <b>"winver"</b> and press Enter.</li>
        </ol>

        {/* Image */}
        <div className="flex justify-center my-5">
          <img
            src={osDetails}
            alt="Operating System Details"
            className="rounded-lg shadow-lg border w-full max-w-md"
          />
        </div>

        <p className="font-medium mb-2">The window will display:</p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>Windows Version (Example: Windows 11)</li>
          <li>Build Number</li>
        </ul>

        <div className="bg-indigo-100 p-3 rounded-lg mt-3">
          <p className="font-semibold">Alternative Method:</p>
          <ol className="list-decimal pl-6 mt-2 space-y-1">
            <li>Right-click on <b>This PC / My Computer</b> → <b>Properties</b></li>
            <li>
              You will see:
              <ul className="list-disc pl-6 mt-1">
                <li>Windows Edition (Example: Windows 10 Home)</li>
                <li>System Type (Example: 64-bit Operating System)</li>
              </ul>
            </li>
          </ol>
        </div>
      </div>

      {/* Hardware Detection Section */}
      <div className="mb-6 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-3 text-green-800">
          Steps to Find Hardware Details:
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Right-click on <b>This PC</b> → <b>Properties</b></li>
          <li>
            You will see:
            <ul className="list-disc pl-6 mt-1">
              <li>Processor (Example: Intel Core i5)</li>
              <li>RAM (Example: 8 GB)</li>
              <li>System Type (32-bit or 64-bit)</li>
            </ul>
          </li>
        </ol>

        <p className="font-medium mt-3">For more detailed information:</p>
        <ol className="list-decimal pl-6 mt-2 space-y-2 text-gray-700">
          <li>Press <b>Ctrl + Shift + Esc</b> to open Task Manager.</li>
          <li>
            Go to the <b>Performance</b> tab:
            <ul className="list-disc pl-6 mt-1">
              <li>Check CPU, Memory, and Disk usage.</li>
              <li>Shows detailed hardware information.</li>
            </ul>
          </li>
        </ol>
      
  
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          to="/"
          className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Experiment2;
