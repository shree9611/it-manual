import React from "react";
import { Link } from "react-router-dom";
import { FaMicrochip, FaCogs } from "react-icons/fa";

const Experiment1 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 1.1 - Identify the Parts of a Computer System
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          A computer system is made up of hardware and software parts that work together to perform operations.
        </p>

        {/* Hardware Section */}
        <div className="mb-8 p-4 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-blue-700 mb-3">
            <FaMicrochip /> Hardware
          </h2>
          <p className="mb-4 text-gray-700">
            Hardware refers to the physical parts of the computer — the components you can <b>see and touch</b>.
          </p>

          <table className="w-full border mb-4 text-sm md:text-base shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-blue-200 text-gray-800">
                <th className="border p-2">Part</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Examples</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Input Devices", "Used to enter data", "Keyboard, Mouse, Scanner"],
                ["Output Devices", "Show result", "Monitor, Printer, Speaker"],
                ["CPU", "Processes instructions", "—"],
                ["Memory (RAM & ROM)", "Temporary & Permanent storage", "—"],
                ["Storage Devices", "Save data", "Hard Disk, SSD, Pen Drive"],
                ["Motherboard", "Main circuit board", "—"],
                ["Power Supply (SMPS)", "Provides power", "—"],
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-blue-50" : "bg-white"}>
                  <td className="border p-2">{row[0]}</td>
                  <td className="border p-2">{row[1]}</td>
                  <td className="border p-2">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Software Section */}
        <div className="mb-8 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-green-700 mb-3">
            <FaCogs /> Software
          </h2>
          <p className="mb-4 text-gray-700">
            Software is a set of programs or instructions that run on the computer. You cannot touch software, but it helps hardware work.
          </p>

          <table className="w-full border mb-6 text-sm md:text-base shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-green-200 text-gray-800">
                <th className="border p-2">Type</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Examples</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["System Software", "Helps computer run", "Windows, Linux"],
                ["Application Software", "Used for tasks", "MS Word, Excel, Chrome"],
                ["Utility Software", "System management", "Antivirus, File Manager"],
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-green-50" : "bg-white"}>
                  <td className="border p-2">{row[0]}</td>
                  <td className="border p-2">{row[1]}</td>
                  <td className="border p-2">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>

        
        </div>

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Experiment1;
