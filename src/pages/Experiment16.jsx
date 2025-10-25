import React from "react";
import { Link } from "react-router-dom";
import { FaMobileAlt, FaLock, FaShieldAlt, FaKey, FaCheckCircle } from "react-icons/fa";

const Experiment16 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.4 - Enable and Test Multi-Factor Authentication (MFA)
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to secure your Google Account by setting up and testing Two-Factor Authentication (2FA).
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaLock /> Step 1: Sign in to the Google Account
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Visit <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">https://myaccount.google.com</a></li>
            <li>Click on <b>“Sign in”</b> and enter your email ID and password.</li>
          </ul>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaShieldAlt /> Step 2: Open Security Settings
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>After logging in, click on the <b>“Security”</b> tab on the left-side menu.</li>
            <li>Scroll down to the section titled <b>“Signing in to Google”</b>.</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaKey /> Step 3: Select "2-Step Verification"
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Click on <b>“2-Step Verification”</b>.</li>
            <li>A page will appear explaining the feature — click <b>“Get Started”</b>.</li>
          </ul>
        </div>

        {/* Step 4 */}
        <div className="mb-8 p-5 border-l-4 border-red-500 bg-red-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-red-700 flex items-center gap-2 mb-2">
            <FaLock /> Step 4: Re-enter the Account Password
          </h2>
          <p className="text-gray-700">For verification, you must enter your Google account password again.</p>
        </div>

        {/* Step 5 */}
        <div className="mb-8 p-5 border-l-4 border-purple-500 bg-purple-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-purple-700 flex items-center gap-2 mb-2">
            <FaMobileAlt /> Step 5: Add a Mobile Number
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Enter a valid mobile phone number.</li>
            <li>Choose to receive the code via <b>SMS</b> or <b>phone call</b>.</li>
            <li>Click <b>Next</b>.</li>
          </ul>
        </div>

        {/* Step 6 */}
        <div className="mb-8 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2 mb-2">
            <FaKey /> Step 6: Enter the Verification Code
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>A 6-digit OTP will be sent to your phone number.</li>
            <li>Enter the code in the provided field and click <b>Next</b>.</li>
          </ul>
        </div>

        {/* Step 7 */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaShieldAlt /> Step 7: Enable Two-Factor Authentication
          </h2>
          <p className="text-gray-700">
            If the verification code is correct, a confirmation message will appear.  
            Click on <b>“Turn On”</b> to activate 2-Step Verification.
          </p>
        </div>

        {/* Testing MFA */}
        <div className="mb-8 p-5 border-l-4 border-teal-500 bg-teal-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-teal-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Testing MFA
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Log out from your Gmail account.</li>
            <li>Try logging in again using your email and password.</li>
            <li>You will now be prompted to enter a code sent to your phone.</li>
            <li>Enter the code to access your account securely.</li>
          </ol>
        </div>

        {/* Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Security Tips:
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Always keep your recovery phone number up-to-date.</li>
            <li>Never share your verification codes with anyone.</li>
            <li>Enable MFA for other important accounts like social media and banking.</li>
            <li>Consider using an authenticator app for added protection.</li>
          </ul>
        </div>

        {/* Video */}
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

export default Experiment16;
