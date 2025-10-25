import React from "react";
import { Link } from "react-router-dom";
import { FaFileWord, FaFilePdf, FaLock, FaCheckCircle } from "react-icons/fa";

const Experiment26 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.6 – Encrypt and Secure Sensitive Files
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to password protect Word documents, PDFs, and folders/files using built-in OS tools to secure sensitive information.
        </p>

        {/* Password Protect Word Document */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaFileWord /> Password Protect a Word Document
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open the file in Microsoft Word.</li>
            <li>Go to <b>File → Info</b>.</li>
            <li>Click <b>Protect Document → Encrypt with Password</b>.</li>
            <li>Enter a strong password and click <b>OK</b>.</li>
            <li>Save the document.</li>
          </ol>
        </div>

        {/* Password Protect PDF via Word */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaFilePdf /> Password Protect a PDF File (via MS Word)
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open your Word file and go to <b>File → Save As</b>.</li>
            <li>Select <b>PDF</b> as the file type.</li>
            <li>Click <b>Options</b> and check <b>Encrypt the document with a password</b>.</li>
            <li>Enter a password and save the PDF.</li>
          </ol>
        </div>

        {/* Password Protect Folder/File (Windows EFS) */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaLock /> Password Protect a Folder/File (Windows EFS)
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Right-click on the file or folder you want to encrypt.</li>
            <li>Click <b>Properties</b>.</li>
            <li>Under the <b>General</b> tab, click <b>Advanced...</b>.</li>
            <li>Check the box <b>"Encrypt contents to secure data"</b>.</li>
            <li>Click <b>OK</b>, then <b>Apply</b>.</li>
            <li>Choose whether to encrypt just the file or the entire folder.</li>
          </ol>
          <p className="mt-2 text-gray-700 italic">
            Note: This encryption is tied to your Windows user account. Others cannot open it even if they copy the file.
          </p>
        </div>

        {/* Security Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Security Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Use strong passwords with a mix of letters, numbers, and symbols.</li>
            <li>Do not share passwords with unauthorized users.</li>
            <li>Keep backups of important encrypted files in secure locations.</li>
            <li>Regularly update passwords for sensitive files.</li>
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

export default Experiment26;
