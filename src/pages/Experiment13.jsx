import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaBug, FaLock, FaUserSecret, FaExclamationTriangle } from "react-icons/fa";

const Experiment13 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 3.1 - Identify Different Cyber Threats
        </h1>

        <p className="mb-6 text-gray-700 text-center leading-relaxed">
          Explore different types of cyber threats that affect individuals and organizations, along with real-world examples of major cyber incidents.
        </p>

        {/* Threat 1 */}
        <div className="mb-6 p-5 border-l-4 border-red-500 bg-red-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-red-700 flex items-center gap-2">
            <FaBug /> 1. Malware
          </h2>
          <p className="text-gray-700 mt-2">
            Malware is malicious software designed to harm systems or steal information. It includes viruses, worms, trojans, and spyware.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> The <b>ILOVEYOU</b> virus (2000) spread through email, deleting files and causing over <b>$10 billion</b> in damages worldwide.
          </p>
        </div>

        {/* Threat 2 */}
        <div className="mb-6 p-5 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-yellow-700 flex items-center gap-2">
            <FaUserSecret /> 2. Phishing
          </h2>
          <p className="text-gray-700 mt-2">
            Phishing tricks users into revealing personal information through fake emails or websites that look legitimate.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> In <b>2020</b>, attackers sent fake Netflix emails asking users to update payment info. Many unknowingly entered their credit card details on a fake site.
          </p>
        </div>

        {/* Threat 3 */}
        <div className="mb-6 p-5 border-l-4 border-purple-500 bg-purple-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-purple-700 flex items-center gap-2">
            <FaLock /> 3. Ransomware
          </h2>
          <p className="text-gray-700 mt-2">
            Ransomware locks a user's files and demands payment to unlock them. It’s one of the most dangerous forms of cyber attacks.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> The <b>WannaCry</b> attack (2017) affected hospitals, banks, and companies in over 150 countries, demanding Bitcoin payments to restore data.
          </p>
        </div>

        {/* Threat 4 */}
        <div className="mb-6 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-2">
            <FaUserSecret /> 4. Social Engineering
          </h2>
          <p className="text-gray-700 mt-2">
            Attackers manipulate people into revealing confidential information by pretending to be trustworthy individuals.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> A hacker posing as an IT technician called an employee and convinced them to share their email password, leading to a data breach.
          </p>
        </div>

        {/* Threat 5 */}
        <div className="mb-6 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaExclamationTriangle /> 5. Denial of Service (DoS) Attack
          </h2>
          <p className="text-gray-700 mt-2">
            In a DoS attack, hackers flood a system or network with excessive traffic, making it slow or unavailable.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> In <b>2016</b>, a DoS attack on <b>Dyn</b> (a DNS provider) caused major sites like Twitter, Reddit, and Spotify to go offline for several hours.
          </p>
        </div>

        {/* Threat 6 */}
        <div className="mb-8 p-5 border-l-4 border-pink-500 bg-pink-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-pink-700 flex items-center gap-2">
            <FaShieldAlt /> 6. Identity Theft
          </h2>
          <p className="text-gray-700 mt-2">
            Identity theft happens when attackers steal someone’s personal details to commit fraud or financial crimes.
          </p>
          <p className="mt-2 text-gray-800 font-medium">
            <b>Real-world Example:</b> The <b>Equifax Data Breach</b> (2017) exposed sensitive information of over <b>147 million</b> people, later used for fraudulent loan applications.
          </p>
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

export default Experiment13;
