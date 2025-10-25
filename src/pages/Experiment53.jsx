import React from "react";
import { Link } from "react-router-dom";
import { FaListUl, FaChartBar, FaGlobe } from "react-icons/fa";

const Experiment53 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
        
        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 13.1 – Research and Report on Popular IT Certifications
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          This experiment focuses on researching and comparing popular IT certifications 
          across different domains such as Networking, Cloud, Security, Development, 
          and IT Support.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-5 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaListUl /> Steps to Perform the Experiment
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-3">
            <li>
              Select at least five certifications from different IT domains such as:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Networking – CCNA (Cisco Certified Network Associate)</li>
                <li>Security – CompTIA Security+</li>
                <li>Cloud – AWS Certified Cloud Practitioner</li>
                <li>Development – Microsoft Azure Developer Associate</li>
                <li>IT Support – Google IT Support Professional Certificate</li>
              </ul>
            </li>
            <li>
              Collect information for each certification including:
              <ul className="list-disc list-inside ml-5 mt-1">
                <li>Issuing Organization</li>
                <li>Domain and Level</li>
                <li>Eligibility or Prerequisites</li>
                <li>Skills Covered</li>
                <li>Exam Format and Duration</li>
                <li>Validity Period</li>
                <li>Career Opportunities</li>
                <li>Official Website</li>
              </ul>
            </li>
            <li>
              Compare and summarize the certifications highlighting differences and 
              suggesting which ones are best for beginners or advanced learners.
            </li>
          </ol>
        </div>

        {/* Table Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-indigo-700 mb-3 flex items-center gap-2">
            <FaChartBar /> Comparison of Popular IT Certifications
          </h3>

          <table className="w-full border border-gray-300 rounded-lg overflow-hidden text-sm">
            <thead className="bg-indigo-100 text-indigo-800">
              <tr>
                <th className="border px-4 py-2 text-left">Certification</th>
                <th className="border px-4 py-2 text-left">Domain</th>
                <th className="border px-4 py-2 text-left">Level</th>
                <th className="border px-4 py-2 text-left">Issuing Organization</th>
                <th className="border px-4 py-2 text-left">Career Opportunities</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">CCNA</td>
                <td className="border px-4 py-2">Networking</td>
                <td className="border px-4 py-2">Associate</td>
                <td className="border px-4 py-2">Cisco</td>
                <td className="border px-4 py-2">Network Engineer, Network Administrator</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">CompTIA Security+</td>
                <td className="border px-4 py-2">Cybersecurity</td>
                <td className="border px-4 py-2">Entry-Level</td>
                <td className="border px-4 py-2">CompTIA</td>
                <td className="border px-4 py-2">Security Analyst, Cybersecurity Specialist</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">AWS Certified Cloud Practitioner</td>
                <td className="border px-4 py-2">Cloud</td>
                <td className="border px-4 py-2">Foundational</td>
                <td className="border px-4 py-2">Amazon Web Services</td>
                <td className="border px-4 py-2">Cloud Engineer, Cloud Consultant</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Microsoft Azure Developer Associate</td>
                <td className="border px-4 py-2">Development</td>
                <td className="border px-4 py-2">Associate</td>
                <td className="border px-4 py-2">Microsoft</td>
                <td className="border px-4 py-2">Software Developer, Azure Engineer</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="border px-4 py-2 font-medium">Google IT Support Certificate</td>
                <td className="border px-4 py-2">IT Support</td>
                <td className="border px-4 py-2">Entry-Level</td>
                <td className="border px-4 py-2">Google</td>
                <td className="border px-4 py-2">IT Support Specialist, Help Desk Technician</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Observation Section */}
        <div className="mb-6 p-5 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
          <h3 className="text-xl font-semibold text-yellow-700 mb-2 flex items-center gap-2">
            <FaGlobe /> Observation and Summary
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Each certification focuses on specific IT skills and domains. 
            <b> CCNA </b> and <b>CompTIA Security+</b> are best for beginners interested 
            in networking and security respectively. 
            <b> AWS </b> and <b>Microsoft Azure</b> certifications are ideal for cloud and development roles. 
            <b> Google IT Support </b> certification helps newcomers start a career in technical support.
          </p>
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-block px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            ⬅ Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Experiment53;
