import React from "react";
import { Link } from "react-router-dom";
import { FaUserShield, FaLock, FaWindows, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const Experiment17 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.5 – Implement User Access Control (UAC) Settings on a System
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to access, configure, and test <b>User Account Control (UAC)</b> settings in Windows to improve system security.
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaWindows /> Step 1: Open UAC Settings
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            <li>Click the <b>Start</b> menu or press the <b>Windows key</b>.</li>
            <li>In the search box, type: <code>"UAC"</code>.</li>
            <li>Click on <b>"Change User Account Control settings"</b>.</li>
          </ol>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaUserShield /> Step 2: Adjust UAC Settings
          </h2>
          <p className="text-gray-700 mb-2">
            A window will appear with a vertical slider showing four security levels:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><b>Always Notify</b> – Most secure level.</li>
            <li><b>Notify me only when apps try to make changes (Recommended)</b></li>
            <li><b>Notify me only when apps try to make changes (Do not dim desktop)</b></li>
            <li><b>Never Notify</b> – Least secure.</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaLock /> Step 3: Select a Secure Level
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Select <b>“Notify me only when apps try to make changes to my computer”</b>.</li>
            <li>Click <b>OK</b> to save the settings.</li>
            <li>If prompted, enter the administrator password or confirm the change.</li>
            <li>Close the settings window.</li>
          </ul>
        </div>

        {/* Testing UAC */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Testing UAC Functionality
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Try installing software or changing a system setting.</li>
            <li>A UAC prompt should appear asking:
              <span className="block italic mt-1 text-gray-800">
                “Do you want to allow this app to make changes to your device?”
              </span>
            </li>
            <li>Click <b>Yes</b> or <b>No</b> based on your situation.</li>
          </ol>
        </div>

        {/* Security Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Security Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Keep UAC enabled for all user accounts on the system.</li>
            <li>Never disable UAC unless absolutely necessary.</li>
            <li>Choose the recommended setting for a balance between security and usability.</li>
            <li>Regularly monitor system changes that require UAC approval.</li>
          </ul>
        </div>

        {/* Video Section */}
        <h2 className="text-2xl font-semibold mb-3 text-indigo-800 text-center">
          Watch Tutorial Video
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

export default Experiment17;
