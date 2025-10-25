import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaShieldAlt } from "react-icons/fa";

const Experiment9 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.3 - Create an Email Account and Explore Security Settings
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to create a Gmail account and explore its security settings to keep your account safe.
        </p>

        {/* Part A: Create Account */}
        <div className="mb-8 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-indigo-700 mb-3">
            <FaEnvelope /> Part A: Create a Gmail Account
          </h2>

          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Open a web browser and go to <b>www.gmail.com</b>.</li>
            <li>Click on <b>Create account</b> and choose "For myself" or "For my business" based on your need.</li>
            <li>Fill in required details:
              <ul className="list-disc pl-6 mt-1">
                <li>First Name</li>
                <li>Last Name</li>
                <li>Desired Email ID</li>
                <li>Password (and confirm it)</li>
              </ul>
            </li>
            <li>Click Next, add a phone number (optional), recovery email, date of birth, and gender.</li>
            <li>Click Next again, accept the Google Terms and Conditions.</li>
            <li>The account will be created, and you will be taken to the Gmail inbox.</li>
          </ol>
        </div>

        {/* Part B: Security Settings */}
        <div className="mb-8 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-green-700 mb-3">
            <FaShieldAlt /> Part B: Explore Security Settings
          </h2>

          <p className="mb-4 text-gray-700">
            After logging into Gmail:
          </p>

          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Click the profile icon at the top-right corner of the page.</li>
            <li>Select <b>Manage your Google Account</b>.</li>
            <li>In the left menu, click on the <b>Security</b> tab.</li>
          </ol>

          <p className="font-semibold mt-4 mb-2">Important Security Settings:</p>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              <b>2-Step Verification:</b>
              <ol className="list-decimal pl-6 mt-1">
                <li>Scroll to "Signing in to Google".</li>
                <li>Click <b>2-Step Verification → Get Started</b>.</li>
                <li>Enter account password again.</li>
                <li>Add mobile number and choose to receive code via SMS or call.</li>
                <li>Enter received code and click <b>Turn On</b>.</li>
              </ol>
            </li>
            <li>
              <b>Recovery Phone/Email:</b>
              <ol className="list-decimal pl-6 mt-1">
                <li>Scroll to "Ways we can verify it's you".</li>
                <li>Click <b>Recovery phone</b> to add/update number.</li>
                <li>Click <b>Recovery email</b> to add/update email address.</li>
                <li>Enter details and confirm.</li>
              </ol>
            </li>
            <li>
              <b>Recent Security Activity:</b>
              <ol className="list-decimal pl-6 mt-1">
                <li>Scroll down to <b>Recent security activity</b>.</li>
                <li>Click <b>Review security events</b> and check for unknown/suspicious activity.</li>
              </ol>
            </li>
            <li>
              <b>Devices:</b>
              <ol className="list-decimal pl-6 mt-1">
                <li>Scroll to <b>Your devices</b>.</li>
                <li>Click <b>Manage all devices</b> to review the list.</li>
                <li>Click the three dots next to unknown devices and select <b>Sign out</b>.</li>
              </ol>
            </li>
          </ul>
        </div>

       

        {/* Back Button */}
        <Link
          to="/"
          className="inline-block mt-4 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Experiment9;
