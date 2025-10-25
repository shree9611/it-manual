import React from "react";
import { Link } from "react-router-dom";
import { FaNetworkWired } from "react-icons/fa";

const Experiment7 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.1 - Real-World Examples of Network Types
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Explore three real-world examples for each type of network: LAN, MAN, and WAN.
        </p>

        {/* Network Table */}
        <div className="mb-8 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-indigo-700 mb-4">
            <FaNetworkWired /> Network Types & Examples
          </h2>

          <table className="w-full border text-sm md:text-base shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-indigo-200 text-gray-800">
                <th className="border p-2">Network Type</th>
                <th className="border p-2">Full Form</th>
                <th className="border p-2">Real-world Examples</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["LAN", "Local Area Network", "1. Computer lab in college or school\n2. Office network inside a company building\n3. Home Wi-Fi network"],
                ["MAN", "Metropolitan Area Network", "1. Bank branches connected within a city\n2. City-wide police department network\n3. Cable TV network in a city"],
                ["WAN", "Wide Area Network", "1. The Internet (global)\n2. Railway reservation system across the country\n3. Multinational company network across countries"],
              ].map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-indigo-50" : "bg-white"}>
                  <td className="border p-2 font-semibold">{row[0]}</td>
                  <td className="border p-2">{row[1]}</td>
                  <td className="border p-2 whitespace-pre-line">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Optional Video Section */}
        
  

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

export default Experiment7;
