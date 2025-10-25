import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaDownload, FaBug, FaSyncAlt, FaCheckCircle } from "react-icons/fa";

const Experiment14 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.2 - Install and Run an Antivirus Scan
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to install and run a free antivirus program (Avast Free Antivirus) to protect your computer from malware, spyware, and performance issues.
        </p>

        {/* Part A - Install Antivirus */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaDownload /> Part A: Install a Free Antivirus (Example: Avast Free Antivirus)
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Open a web browser and go to: <a href="https://www.avast.com/free-antivirus-download" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">https://www.avast.com/free-antivirus-download</a></li>
            <li>Click on <b>"Free Download"</b>.</li>
            <li>Once the setup file is downloaded, double-click it to open.</li>
            <li>Click <b>"Install"</b> and wait for the installation to complete.</li>
            <li>After installation, Avast Antivirus will open automatically.</li>
          </ol>
        </div>

        {/* Part B - Run System Scan */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaShieldAlt /> Part B: Run a System Scan
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Open <b>Avast Antivirus</b> from the desktop or Start menu.</li>
            <li>In the main window, click on <b>"Run Smart Scan"</b> or <b>"Scan Now"</b>.</li>
            <li>The antivirus will start scanning the system for:
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                <li><b>Malware</b> (viruses, spyware, etc.)</li>
                <li><b>Outdated software</b></li>
                <li><b>Weak passwords</b></li>
                <li><b>Performance issues</b></li>
              </ul>
            </li>
            <li>Wait for the scan to complete — it may take a few minutes.</li>
            <li>Review the scan results carefully.</li>
            <li>If any threats are found, click on <b>"Resolve"</b> or <b>"Fix Automatically"</b>.</li>
            <li>Restart the computer if prompted.</li>
          </ol>
        </div>

        {/* Visual Tip Section */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Tips:
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Keep your antivirus software updated for the best protection.</li>
            <li>Run a full system scan once every week.</li>
            <li>Do not download files from untrusted websites.</li>
          </ul>
        </div>

        {/* Optional Video Tutorial */}
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800 text-center">
          Watch the Tutorial Video:
        </h2>
        <div className="my-4 aspect-video overflow-hidden rounded-lg shadow-md">
         
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-block mt-4 px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            ⬅ Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Experiment14;
