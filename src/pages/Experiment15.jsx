import React from "react";
import { Link } from "react-router-dom";
import { FaLock, FaKey, FaSave, FaShieldAlt, FaCheckCircle } from "react-icons/fa";

const Experiment15 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.3 - Create Strong Passwords Using Password Managers
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to create and manage strong, secure passwords using a password manager like Bitwarden.
        </p>

        {/* Part A - Create Bitwarden Account */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaLock /> Part A: Create a Bitwarden Account
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Open a web browser and go to: <a href="https://bitwarden.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">https://bitwarden.com</a></li>
            <li>Click on <b>"Get Started"</b>.</li>
            <li>Click <b>"Create Account"</b>.</li>
            <li>Fill in the form:
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                <li>Enter your email address</li>
                <li>Create a strong <b>master password</b> (this unlocks all saved passwords)</li>
                <li>Confirm the password</li>
              </ul>
            </li>
            <li>Click <b>Submit</b> to create your account.</li>
          </ol>
        </div>

        {/* Part B - Generate a Strong Password */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaKey /> Part B: Generate a Strong Password
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>After logging in, go to the <b>"Tools"</b> section in the menu.</li>
            <li>Click on <b>"Password Generator"</b>.</li>
            <li>Choose the following settings:
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                <li><b>Length:</b> Minimum 12–16 characters</li>
                <li>Include uppercase, lowercase, numbers, and symbols</li>
              </ul>
            </li>
            <li>The tool will generate a strong random password like <b>P@ssW0rD#9u3x!4</b>.</li>
            <li>Click <b>Copy</b> or <b>Save</b> to store it in your Bitwarden vault.</li>
          </ol>
        </div>

        {/* Part C - Store Login Details */}
        <div className="mb-8 p-5 border-l-4 border-purple-500 bg-purple-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-purple-700 flex items-center gap-2 mb-2">
            <FaSave /> Part C: Store Login Details
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Click on <b>"Vault"</b> → <b>"Add Item"</b>.</li>
            <li>Enter the following details:
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                <li><b>Name:</b> Website name (e.g., Gmail)</li>
                <li><b>Username or Email:</b> Your login email</li>
                <li><b>Password:</b> The strong password you generated</li>
                <li><b>Website URL:</b> The login page link</li>
              </ul>
            </li>
            <li>Click <b>Save</b> to securely store the credentials.</li>
          </ol>
        </div>

        {/* Tips Section */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Tips for Strong Password Management:
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Use different passwords for every website or service.</li>
            <li>Enable two-factor authentication (2FA) for better security.</li>
            <li>Never share your master password with anyone.</li>
            <li>Regularly update passwords for sensitive accounts.</li>
          </ul>
        </div>

        {/* Optional Tutorial Video */}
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

export default Experiment15;
