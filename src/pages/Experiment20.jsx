import React from "react";
import { Link } from "react-router-dom";
import { FaHdd, FaCloudUploadAlt, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const Experiment20 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.8 – Set Up and Perform a Basic Data Backup
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to back up your important files to an <b>external drive</b> or <b>cloud storage</b> to prevent data loss.
        </p>

        {/* Part A: Backup to External Drive */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaHdd /> Part A: Backup to an External Drive
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Insert a Pen Drive or External Hard Drive into the computer.</li>
            <li>Select important files (Documents, Photos, Videos, etc.).</li>
            <li>Right-click → <b>Copy</b> or press <b>Ctrl + C</b>.</li>
            <li>Open the External Drive, right-click → <b>Paste</b> or press <b>Ctrl + V</b>.</li>
            <li>Confirm that files are copied successfully.</li>
          </ol>
        </div>

        {/* Part B: Backup to Cloud */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaCloudUploadAlt /> Part B: Backup to Cloud (Google Drive)
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open a web browser and go to <a className="text-blue-600 underline" href="https://drive.google.com" target="_blank" rel="noreferrer">https://drive.google.com</a>.</li>
            <li>Sign in with your Google account.</li>
            <li>Click the <b>+ New</b> button.</li>
            <li>Choose <b>File Upload</b> or <b>Folder Upload</b>.</li>
            <li>Select files or folders and upload them to your Google Drive.</li>
          </ol>
        </div>

        {/* Testing and Tips */}
        <div className="mb-8 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Tips for Successful Backup
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Regularly back up files to prevent data loss.</li>
            <li>Verify that files are properly copied before deleting originals.</li>
            <li>Use both external and cloud backups for maximum security.</li>
            <li>Organize files in folders for easier recovery.</li>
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

export default Experiment20;
