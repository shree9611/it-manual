import React from "react";
import { Link } from "react-router-dom";
import { FaGlobe, FaEnvelope, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";

const Experiment21 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.1 – Spot Fake Websites and Phishing Emails
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment helps you identify <b>fake websites</b> and <b>phishing emails</b> using visual cues, URL checks, and online verification tools.
        </p>

        {/* Part A: Spotting Fake Websites */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaGlobe /> Part A: Spotting Fake Websites
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open different website samples:
              <ul className="list-disc list-inside ml-5 text-gray-700">
                <li>Visit real websites: <a className="text-blue-600 underline" href="https://www.amazon.in" target="_blank" rel="noreferrer">amazon.in</a>, <a className="text-blue-600 underline" href="https://www.google.com" target="_blank" rel="noreferrer">google.com</a></li>
                <li>Visit simulated/safe fake websites or offline screenshots.</li>
              </ul>
            </li>
            <li>Check the URL carefully: HTTPS for real sites, HTTP, misspellings, or strange extensions for fake ones.</li>
            <li>Look for website design quality: poor grammar, low-quality images, or broken links indicate fake sites.</li>
            <li>Check Contact Info and About Page: real websites provide valid company info.</li>
            <li>Use online tools like <a className="text-blue-600 underline" href="https://transparencyreport.google.com/" target="_blank" rel="noreferrer">Google Transparency Report</a> to verify domain ownership and age.</li>
          </ol>
        </div>

        {/* Part B: Identifying Phishing Emails */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaEnvelope /> Part B: Identifying Phishing Emails
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Review email samples (printed or in sample inboxes) containing genuine and fake emails.</li>
            <li>Examine the sender's address: legitimate emails come from known domains; phishing emails often use misspellings or suspicious domains.</li>
            <li>Look for urgent or scary language like "Your account will be locked!" or "Click to win now!".</li>
            <li>Check for spelling and grammar; phishing emails often contain typos and awkward phrasing.</li>
            <li>Hover over links to see the real URL without clicking; ensure it matches the expected domain.</li>
            <li>Avoid downloading unknown attachments (exe, zip, or suspicious files).</li>
          </ol>
        </div>

        {/* Security Tips */}
        <div className="mb-8 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Safety Tips
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Always verify the website's URL and SSL certificate.</li>
            <li>Be cautious of emails asking for personal information.</li>
            <li>Never click on suspicious links or attachments.</li>
            <li>Use anti-phishing browser extensions and email filters.</li>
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

export default Experiment21;
