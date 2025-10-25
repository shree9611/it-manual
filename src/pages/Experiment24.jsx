import React from "react";
import { Link } from "react-router-dom";
import { FaWindows, FaCheckCircle, FaShieldAlt, FaTrash } from "react-icons/fa";

const Experiment24 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.4 – Update and Patch Management
        </h1>

        {/* Part A */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaWindows /> Part A: Check OS & Software Updates (Windows Example)
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>
              <b>Check for Windows Updates:</b>
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Click Start Menu → type <b>Settings</b> → open it.</li>
                <li>Go to <b>Update & Security</b> → <b>Windows Update</b>.</li>
                <li>Click <b>Check for updates</b>. If updates are available, click <b>Download and Install</b>.</li>
                <li>Restart the system if required.</li>
              </ul>
            </li>
            <li>
              <b>Update Installed Applications:</b>
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Open <b>Microsoft Store</b>.</li>
                <li>Click <b>Library</b> at the bottom-left.</li>
                <li>Press <b>Get updates</b> to update all apps.</li>
              </ul>
            </li>
          </ol>
        </div>

        {/* Part B */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaShieldAlt /> Part B: Antivirus Scan & Remove Unnecessary Apps
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>
              <b>Run Antivirus Scan:</b>
              <ul className="list-disc list-inside ml-5 mt-1">
                <li><b>Windows Defender:</b> Start → Windows Security → Virus & Threat Protection → Quick Scan (or Full Scan). Follow instructions to remove detected threats.</li>
                <li><b>Third-party Antivirus (Avast, Kaspersky):</b> Open the app → Scan → Smart Scan or Full System Scan. Follow on-screen instructions.</li>
              </ul>
            </li>
            <li>
              <b>Uninstall Unnecessary Applications:</b>
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Start → Settings → Apps → Installed Apps.</li>
                <li>Scroll through the list and click on apps you don't use → Uninstall.</li>
              </ul>
            </li>
          </ol>
        </div>

        {/* Part C */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Part C: Notes After Activity
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Were updates installed successfully?</li>
            <li>Did the antivirus scan detect any threats?</li>
            <li>How many unused apps did you remove?</li>
          </ul>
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

export default Experiment24;
