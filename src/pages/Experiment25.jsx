import React from "react";
import { Link } from "react-router-dom";
import { FaDatabase, FaCloud, FaUsb, FaCheckCircle } from "react-icons/fa";

const Experiment25 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.5 – Implement a Backup Strategy
        </h1>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaDatabase /> Step 1: Identify Important Data
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Choose important files/folders (Documents, Pictures, Desktop, etc.).</li>
            <li>Create a folder on your desktop named <b>"Backup Test"</b>.</li>
            <li>Copy your selected files into this folder.</li>
          </ol>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaCloud /> Step 2: Choose Backup Location
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>External storage (USB, external hard disk)</li>
            <li>Cloud storage (Google Drive, Dropbox, OneDrive)</li>
            <li>Another partition (D:\ or E:\ if available)</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaUsb /> Step 3: Manual Backup Method
          </h2>
          <p className="text-gray-700 mb-2"><b>a. To USB or External Drive:</b></p>
          <ol className="list-decimal list-inside text-gray-700 space-y-1 ml-5">
            <li>Plug in your USB drive.</li>
            <li>Create a folder named <b>"MyBackup"</b> on the drive.</li>
            <li>Copy the <b>"Backup Test"</b> folder from your desktop into this drive.</li>
          </ol>
          <p className="text-gray-700 mb-2 mt-3"><b>b. To Google Drive (Cloud):</b></p>
          <ol className="list-decimal list-inside text-gray-700 space-y-1 ml-5">
            <li>Go to <a href="https://drive.google.com" target="_blank" rel="noreferrer" className="text-blue-600 underline">Google Drive</a>.</li>
            <li>Log in with your Gmail account.</li>
            <li>Click <b>"+ New"</b> → File Upload or Folder Upload.</li>
            <li>Select the <b>"Backup Test"</b> folder and upload it.</li>
          </ol>
        </div>

        {/* Step 4 */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 4: Verify the Backup
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Open the backup copy from USB or cloud and check if files open correctly.</li>
            <li>Compare files with the original to ensure they match.</li>
          </ul>
        </div>

        {/* Step 5 */}
        <div className="mb-8 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 5: Create a Simple Backup Schedule
          </h2>
          <p className="text-gray-700 mb-2">
            Plan your backup schedule:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-5 mb-3">
            <li>What to back up: Documents, school files, images</li>
            <li>Where to store: USB drive and Google Drive</li>
            <li>When to back up: Every Friday evening</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2">Example Table</h3>
          <table className="w-full border-collapse border border-gray-300 text-gray-700">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-3 py-1">Backup Item</th>
                <th className="border border-gray-300 px-3 py-1">Backup Location</th>
                <th className="border border-gray-300 px-3 py-1">Frequency</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-center">
                <td className="border border-gray-300 px-3 py-1">School Documents</td>
                <td className="border border-gray-300 px-3 py-1">Google Drive</td>
                <td className="border border-gray-300 px-3 py-1">Weekly (Friday)</td>
              </tr>
              <tr className="text-center bg-gray-50">
                <td className="border border-gray-300 px-3 py-1">Personal Photos</td>
                <td className="border border-gray-300 px-3 py-1">External Hard Disk</td>
                <td className="border border-gray-300 px-3 py-1">Weekly (Friday)</td>
              </tr>
              <tr className="text-center">
                <td className="border border-gray-300 px-3 py-1">Project Work</td>
                <td className="border border-gray-300 px-3 py-1">USB Pendrive</td>
                <td className="border border-gray-300 px-3 py-1">Monthly (1st) / Daily (if updated)</td>
              </tr>
            </tbody>
          </table>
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

export default Experiment25;
