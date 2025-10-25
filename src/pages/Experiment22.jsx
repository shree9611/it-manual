import React from "react";
import { Link } from "react-router-dom";
import { FaGlobe, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const Experiment22 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 4.2 – Analyze Real vs. Fake Websites
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to identify real and fake websites by analyzing URLs, HTTPS, security certificates, website design, and contact information.
        </p>

        {/* Step 1 */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2 mb-2">
            <FaGlobe /> Step 1: Check the Web Address (URL)
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Open your browser (Chrome, Firefox, etc.).</li>
            <li>Look at the website's URL in the address bar.</li>
            <li>Real sites usually start with <b>https://</b> and look professional.</li>
            <li>Examples:
              <ul className="list-disc list-inside ml-5">
                <li>Real: <a className="text-blue-600 underline" href="https://www.amazon.in" target="_blank" rel="noreferrer">https://www.amazon.in</a></li>
                <li>Fake: <a className="text-red-600 underline" href="http://amazon-discounts.xyz" target="_blank" rel="noreferrer">http://amazon-discounts.xyz</a></li>
              </ul>
            </li>
            <li>Look for spelling errors, extra words, or strange endings (.xyz, .info).</li>
          </ul>
        </div>

        {/* Step 2 */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 2: Click on the Padlock Icon
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Click the padlock icon before the URL to view the site's security certificate.</li>
            <li>Real sites show "Connection is secure" and a valid certificate issued by a trusted authority.</li>
            <li>Fake sites may show "Not secure," expired, or suspicious certificates, or no padlock at all.</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div className="mb-8 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 3: Check Website Design and Content
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Look for logos, images, and quality of content.</li>
            <li>Fake sites often have blurry logos, grammar mistakes, or broken links.</li>
            <li>Real sites look clean, professional, and easy to use.</li>
          </ul>
        </div>

        {/* Step 4 */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 flex items-center gap-2 mb-2">
            <FaCheckCircle /> Step 4: Verify Contact Information
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Scroll down to the "Contact Us" or "About" page.</li>
            <li>Check for a valid phone number, real address, and professional email.</li>
            <li>Fake sites may have no contact info or suspicious email addresses.</li>
          </ul>
        </div>

        {/* Step 5 */}
        <div className="mb-8 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2 mb-2">
            <FaGlobe /> Step 5: Search Website Name on Google
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Search the website name and reviews (e.g., "xyzstore reviews").</li>
            <li>Check for reports of scams, bad reviews, or warnings.</li>
            <li>Absence of presence on trusted sources may indicate a fake site.</li>
          </ul>
        </div>

        {/* Step 6 */}
        <div className="mb-8 p-5 border-l-4 border-teal-500 bg-teal-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-teal-700 flex items-center gap-2 mb-2">
            <FaExclamationTriangle /> Step 6: Use a Website Checker Tool (Optional)
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Check any suspicious website using free tools:
              <ul className="list-disc list-inside ml-5">
                <li><a className="text-blue-600 underline" href="https://www.virustotal.com/" target="_blank" rel="noreferrer">VirusTotal</a></li>
                <li><a className="text-blue-600 underline" href="https://transparencyreport.google.com/safe-browsing/search" target="_blank" rel="noreferrer">Google Safe Browsing</a></li>
                <li><a className="text-blue-600 underline" href="https://whois.domaintools.com/" target="_blank" rel="noreferrer">Whois Domain Lookup</a></li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Table */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg overflow-x-auto">
          <h3 className="text-xl font-semibold text-indigo-700 mb-3">Example Table of Website Analysis</h3>
          <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-200">
              <tr>
                <th className="border px-3 py-1">Website Address</th>
                <th className="border px-3 py-1">HTTPS Present?</th>
                <th className="border px-3 py-1">Padlock?</th>
                <th className="border px-3 py-1">Spelling OK?</th>
                <th className="border px-3 py-1">Certificate</th>
                <th className="border px-3 py-1">Final Verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-gray-700 text-center">
                <td className="border px-3 py-1">http://amazOn.in</td>
                <td className="border px-3 py-1">Yes</td>
                <td className="border px-3 py-1">Yes</td>
                <td className="border px-3 py-1">Yes</td>
                <td className="border px-3 py-1">Secure</td>
                <td className="border px-3 py-1">Real</td>
              </tr>
              <tr className="text-gray-700 text-center">
                <td className="border px-3 py-1">http://amazOn-offer.xyz</td>
                <td className="border px-3 py-1">Valid</td>
                <td className="border px-3 py-1">No</td>
                <td className="border px-3 py-1">No</td>
                <td className="border px-3 py-1">Invalid</td>
                <td className="border px-3 py-1">Fake</td>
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

export default Experiment22;
