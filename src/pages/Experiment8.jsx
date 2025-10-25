import React from "react";
import { Link } from "react-router-dom";
import { FaNetworkWired } from "react-icons/fa";

const Experiment8 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.2 - Find Your Physical (MAC) and Logical (IP) Address
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to find your computer’s MAC (Physical) and IP (Logical) addresses in Windows.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-indigo-700 mb-3">
            <FaNetworkWired /> Steps for Windows System
          </h2>

          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Press <b>Windows + R</b> to open the Run dialog box.</li>
            <li>Type <b>cmd</b> and press Enter to open the Command Prompt.</li>
            <li>In the Command Prompt window, type the command: <b>ipconfig /all</b></li>
            <li>Press Enter.</li>
            <li>Look for the following details:</li>
          </ol>

          <ul className="list-disc pl-10 mt-2 space-y-1 text-gray-700">
            <li><b>Physical Address:</b> This is the MAC address, e.g., 00-14-2B-3C-4D-5E</li>
            <li><b>IPv4 Address:</b> This is the logical (IP) address, e.g., 192.168.1.10</li>
          </ul>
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

export default Experiment8;
