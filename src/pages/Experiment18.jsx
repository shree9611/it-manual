import React from "react";
import { Link } from "react-router-dom";
import { FaGlobe, FaLock, FaExclamationTriangle, FaCheckCircle, FaShieldAlt } from "react-icons/fa";

const Experiment18 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.6 – Identify Safe vs. Unsafe Websites Using Browser Security Indicators
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment demonstrates how to differentiate between <b>safe</b> and <b>unsafe</b> websites
          using browser security indicators such as <b>padlock icons</b>, <b>HTTPS</b>, and <b>warning messages</b>.
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaGlobe /> Step 1: Open a Web Browser
          </h2>
          <p className="text-gray-700">
            Use browsers like <b>Google Chrome</b>, <b>Microsoft Edge</b>, or <b>Mozilla Firefox</b>.
          </p>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaShieldAlt /> Step 2: Visit a Website
          </h2>
          <p className="text-gray-700">
            In the address bar, type the website URL. Example: <code>https://www.google.com</code>
          </p>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaLock /> Step 3: Look at the Address Bar
          </h2>
          <p className="text-gray-700 mb-2">
            Observe the security indicators to identify if the website is safe or unsafe.
          </p>

          <h3 className="text-lg font-semibold text-green-700 mb-1">✅ Safe Website Indicators</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>🔒 <b>Padlock Icon</b> – Connection is secure and encrypted.</li>
            <li><b>HTTPS</b> – Uses a secure SSL certificate.</li>
            <li><b>Green or neutral text</b> – Indicates a trusted site with no warnings.</li>
          </ul>

          <div className="mt-3 bg-green-50 border border-green-300 p-3 rounded-lg">
            <p className="font-semibold text-green-700">Examples of Safe Websites:</p>
            <ul className="list-disc list-inside text-gray-700">
              <li><a href="https://www.amazon.in" target="_blank" className="text-blue-600 underline">https://www.amazon.in</a></li>
              <li><a href="https://www.digilocker.gov.in" target="_blank" className="text-blue-600 underline">https://www.digilocker.gov.in</a></li>
            </ul>
          </div>

          <h3 className="text-lg font-semibold text-red-700 mt-4 mb-1">❌ Unsafe Website Indicators</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>⚠️ <b>“Not Secure”</b> message – Website doesn’t use HTTPS.</li>
            <li>🚫 <b>Red warning screen</b> – Browser blocks site due to malware or phishing.</li>
            <li>🔓 <b>Broken padlock</b> – Certificate is expired or untrusted.</li>
          </ul>

          <div className="mt-3 bg-red-50 border border-red-300 p-3 rounded-lg">
            <p className="font-semibold text-red-700">Examples of Unsafe Websites:</p>
            <ul className="list-disc list-inside text-gray-700">
              <li>http://example.com (no “s” in HTTP)</li>
              <li>Websites with pop-up ads asking for passwords or card details.</li>
            </ul>
          </div>
        </div>

        {/* Testing Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 4: Test Security Indicators
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open both a <b>safe</b> (https) and an <b>unsafe</b> (http) website.</li>
            <li>Observe browser warnings, padlock icons, or messages like “Not Secure”.</li>
            <li>Record your observations for comparison.</li>
          </ol>
        </div>

        {/* Security Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Safety Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Always use websites with HTTPS and padlock icons.</li>
            <li>Never enter sensitive data on “Not Secure” sites.</li>
            <li>Avoid websites that trigger red browser warnings.</li>
            <li>Report phishing or fake websites immediately.</li>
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

export default Experiment18;
