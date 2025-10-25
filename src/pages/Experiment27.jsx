import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaSms, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";

const Experiment27 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.7 – Recognizing Scam Calls and Messages
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment helps identify scam calls, SMS, and messages, highlighting warning signs and red flags to protect personal information.
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaPhoneAlt /> Step 1: Learn the Warning Signs of Scam Calls
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Phrases like "Your bank account is blocked."</li>
            <li>"You won a lottery!"</li>
            <li>"Share your OTP or password now."</li>
            <li>"Install this app for verification."</li>
          </ul>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaSms /> Step 2: Analyze Scam SMS or WhatsApp Messages
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Messages may come from random mobile numbers.</li>
            <li>Spelling or grammar mistakes are common.</li>
            <li>Suspicious links may be included.</li>
            <li>Messages often ask for urgent action or personal details.</li>
          </ul>
          <p className="mt-2 italic text-gray-700">
            Example Fake Message: <br />
            "Dear Customer, your SBI ATM will be blocked. Please update details here: [phishy-link]"
          </p>
          <p className="mt-2 text-gray-700">
            Safe messages: Come from official IDs (e.g., AXISBANK) and do not ask for personal data or OTP.
          </p>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 3: Identity Red Flags Checklist
          </h2>
          <p className="text-gray-700 mb-2">
            Use this checklist: If you tick <b>Yes</b> to 2 or more, report or ignore the message/call.
          </p>
          <table className="table-auto w-full border border-gray-300 text-gray-700">
            <thead>
              <tr className="bg-yellow-200">
                <th className="border px-2 py-1">Checkpoint</th>
                <th className="border px-2 py-1">Yes/No</th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-yellow-50 even:bg-yellow-100">
                <td className="border px-2 py-1">Message/call sounds urgent</td>
                <td className="border px-2 py-1"> </td>
              </tr>
              <tr className="odd:bg-yellow-50 even:bg-yellow-100">
                <td className="border px-2 py-1">Link looks suspicious</td>
                <td className="border px-2 py-1"> </td>
              </tr>
              <tr className="odd:bg-yellow-50 even:bg-yellow-100">
                <td className="border px-2 py-1">Poor grammar/spelling</td>
                <td className="border px-2 py-1"> </td>
              </tr>
              <tr className="odd:bg-yellow-50 even:bg-yellow-100">
                <td className="border px-2 py-1">Asking for sensitive info</td>
                <td className="border px-2 py-1"> </td>
              </tr>
              <tr className="odd:bg-yellow-50 even:bg-yellow-100">
                <td className="border px-2 py-1">Unknown sender or number</td>
                <td className="border px-2 py-1"> </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Security Tips */}
        <div className="mb-8 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Security Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Never share OTPs, passwords, or personal info via calls or messages.</li>
            <li>Verify unknown numbers by contacting the official company directly.</li>
            <li>Report suspicious calls/messages to your bank or relevant authorities.</li>
            <li>Use caller ID apps or spam filters to block unknown numbers.</li>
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

export default Experiment27;
