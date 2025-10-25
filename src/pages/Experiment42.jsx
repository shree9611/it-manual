import React from "react";
import { Link } from "react-router-dom";
import { FaCloud } from "react-icons/fa";

const Experiment42 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 9.1 – Create a Free Cloud Account
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create free cloud accounts on AWS, Microsoft Azure, and Google Cloud.
        </p>

        {/* Steps */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaCloud /> Steps to Create Free Cloud Accounts
          </h2>

          {/* AWS */}
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">A. AWS Free Tier Account</h3>
            <ol className="list-decimal list-inside text-gray-700 space-y-1">
              <li>Visit <a href="https://aws.amazon.com/free" className="text-blue-600 underline">https://aws.amazon.com/free</a></li>
              <li>Click <b>Create a Free Account</b>.</li>
              <li>Enter your email, set a password, and AWS account name.</li>
              <li>Provide contact info and select <b>Personal Account</b>.</li>
              <li>Enter credit/debit card details for verification.</li>
              <li>Choose the Free Tier plan.</li>
              <li>Complete identity verification using OTP and phone number.</li>
              <li>Sign in to the <b>AWS Management Console</b>.</li>
            </ol>
          </div>

          {/* Azure */}
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">B. Microsoft Azure Free Account</h3>
            <ol className="list-decimal list-inside text-gray-700 space-y-1">
              <li>Visit <a href="https://azure.microsoft.com/free" className="text-blue-600 underline">https://azure.microsoft.com/free</a></li>
              <li>Click <b>Start for Free</b>.</li>
              <li>Sign in with your Microsoft account or create one.</li>
              <li>Enter identity and billing info (credit/debit card required).</li>
              <li>Activate the $200 credit for 30 days and free services for 12 months.</li>
              <li>Access the Azure Portal at <a href="https://portal.azure.com" className="text-blue-600 underline">https://portal.azure.com</a>.</li>
            </ol>
          </div>

          {/* Google Cloud */}
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">C. Google Cloud Free Tier Account</h3>
            <ol className="list-decimal list-inside text-gray-700 space-y-1">
              <li>Visit <a href="https://cloud.google.com/free" className="text-blue-600 underline">https://cloud.google.com/free</a></li>
              <li>Click <b>Get Started for Free</b>.</li>
              <li>Sign in with your Google account.</li>
              <li>Enter billing details for card verification.</li>
              <li>Activate the $300 free credit for 90 days.</li>
              <li>Access the Google Cloud Console at <a href="https://console.cloud.google.com" className="text-blue-600 underline">https://console.cloud.google.com</a>.</li>
            </ol>
          </div>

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

export default Experiment42;
