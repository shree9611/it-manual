import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";

const Experiment23 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.3 – Identify Phishing Emails
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to detect phishing emails by checking sender addresses, hovering over links, reviewing grammar, and spotting suspicious messages.
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaEnvelope /> Step 1: Check the Sender's Email Address
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Open the email and look at the <b>From</b> field.</li>
            <li>Check if the sender's domain is trusted: <b>support@amazon.in</b>.</li>
            <li>Suspicious domains: <b>support@amazon-freediscount.xyzX</b>.</li>
          </ul>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 2: Hover Over Links (Do NOT Click)
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Hover your mouse pointer over links or buttons to see the actual URL.</li>
            <li>Safe example: <code>https://www.amazon.in</code></li>
            <li>Likely fake: <code>http://freedeal.amazon.xyz/login</code></li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 3: Check Grammar and Spelling
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Phishing emails often contain poor grammar, spelling errors, or strange formatting.</li>
            <li>Read the email carefully to spot these mistakes.</li>
          </ul>
        </div>

        {/* Step 4 */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 4: Watch for Urgent or Scary Messages
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Examples of warning messages:
              <ul className="list-disc list-inside ml-5">
                <li>"Your account will be locked in 24 hours!"</li>
                <li>"You have won a free iPhone! Click here to claim!"</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Step 5 */}
        <div className="mb-8 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 5: Look for Generic Greetings
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Suspicious: <b>"Dear Customer"</b></li>
            <li>Safer: <b>"Dear John Smith"</b> (uses your real name).</li>
          </ul>
        </div>

        {/* Step 6 */}
        <div className="mb-8 p-5 border-l-4 border-teal-500 bg-teal-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-teal-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 6: Check Attachments
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Be careful with attachments ending in <code>.exe, .zip, .rar, .scr, .js</code>.</li>
            <li>Do NOT download unless you are sure it is safe and from a trusted sender.</li>
          </ul>
        </div>

        {/* Example Table */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg overflow-x-auto">
          <h3 className="text-xl font-semibold text-indigo-700 mb-3">Example Table of Email Analysis</h3>
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-3 py-1">Email Subject</th>
                <th className="border px-3 py-1">Sender Address</th>
                <th className="border px-3 py-1">Grammar OK?</th>
                <th className="border px-3 py-1">Suspicious Link?</th>
                <th className="border px-3 py-1">Final Verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-gray-700 text-center">
                <td className="border px-3 py-1">Free Gift! Claim Now!</td>
                <td className="border px-3 py-1">promo@amosOn-gift.xyz</td>
                <td className="border px-3 py-1">Poor</td>
                <td className="border px-3 py-1">Yes</td>
                <td className="border px-3 py-1 text-red-600 font-semibold">Fake</td>
              </tr>
              <tr className="text-gray-700 text-center">
                <td className="border px-3 py-1">Your Order Invoice</td>
                <td className="border px-3 py-1">support@amozon.in</td>
                <td className="border px-3 py-1">Yes</td>
                <td className="border px-3 py-1">No</td>
                <td className="border px-3 py-1 text-green-600 font-semibold">Real</td>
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

export default Experiment23;
