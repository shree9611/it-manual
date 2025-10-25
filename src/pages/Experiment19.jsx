import React from "react";
import { Link } from "react-router-dom";
import { FaLock, FaFileAlt, FaUnlock, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const Experiment19= () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.7 – Encrypt and Decrypt a File Using Built-in OS Tools
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to <b>encrypt</b> and <b>decrypt</b> files or folders in Windows to protect sensitive data using built-in tools like EFS (Encrypting File System) or BitLocker.
        </p>

        {/* Step 1: Encrypt File/Folder */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaLock /> Step 1: Encrypt a File or Folder
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Right-click the file or folder you want to encrypt.</li>
            <li>Select <b>Properties</b>.</li>
            <li>In the <b>General</b> tab, click <b>Advanced</b>.</li>
            <li>Check the box <b>Encrypt contents to secure data</b>.</li>
            <li>Click <b>OK</b>, then <b>Apply</b>.</li>
            <li>Choose whether to encrypt just the file or the file and its parent folder.</li>
            <li>Click <b>OK</b> to finish encryption.</li>
          </ol>
        </div>

        {/* Step 2: Decrypt File/Folder */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaUnlock /> Step 2: Decrypt a File or Folder
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Follow the same steps as encryption: Right-click → Properties → Advanced.</li>
            <li>Uncheck the box <b>Encrypt contents to secure data</b>.</li>
            <li>Click <b>OK</b> to decrypt the file or folder.</li>
          </ol>
        </div>

        {/* Note */}
        <div className="mb-8 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
          <p className="text-gray-700">
            <b>Note:</b> This method works only on NTFS-formatted drives. Ensure your drive supports encryption before applying these steps.
          </p>
        </div>

        {/* Testing Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 3: Test Encryption/Decryption
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Try opening the encrypted file with another user account (without permission).</li>
            <li>Check that the file cannot be accessed without the correct credentials.</li>
            <li>After decryption, confirm the file is accessible normally.</li>
          </ol>
        </div>

        {/* Security Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Security Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Always back up encrypted files in case of system failure.</li>
            <li>Do not share encryption keys or passwords with unauthorized users.</li>
            <li>Use strong passwords for BitLocker or EFS to maximize security.</li>
            <li>Regularly review and manage encrypted files to prevent data loss.</li>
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

export default Experiment19;

