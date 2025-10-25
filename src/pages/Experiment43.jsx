import React from "react";
import { Link } from "react-router-dom";
import { FaServer, FaDatabase, FaCloud } from "react-icons/fa";

const Experiment43 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 9.2 – Explore Cloud Console and Key Services
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll explore the dashboards, services, and key features of AWS, Azure, and Google Cloud.
        </p>

        {/* Services Table */}
        <div className="overflow-x-auto mb-8">
          <table className="min-w-full table-auto border border-gray-300 rounded-lg">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2 border">Service Area</th>
                <th className="px-4 py-2 border">AWS</th>
                <th className="px-4 py-2 border">Azure</th>
                <th className="px-4 py-2 border">GCP</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border flex items-center gap-2"><FaServer /> Compute</td>
                <td className="px-4 py-2 border">EC2 (Virtual Machines)</td>
                <td className="px-4 py-2 border">Virtual Machines</td>
                <td className="px-4 py-2 border">Compute Engine</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border flex items-center gap-2"><FaCloud /> Storage</td>
                <td className="px-4 py-2 border">S3 (Simple Storage Service)</td>
                <td className="px-4 py-2 border">Blob Storage</td>
                <td className="px-4 py-2 border">Cloud Storage</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border flex items-center gap-2"><FaDatabase /> Database</td>
                <td className="px-4 py-2 border">RDS, DynamoDB</td>
                <td className="px-4 py-2 border">SQL Database, Cosmos DB</td>
                <td className="px-4 py-2 border">Cloud SQL, Firestore</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border">Networking</td>
                <td className="px-4 py-2 border">VPC, Route 53</td>
                <td className="px-4 py-2 border">Virtual Network, VPC, DNS</td>
                <td className="px-4 py-2 border">VPC, Cloud DNS</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-2 border">Identity & Access Management</td>
                <td className="px-4 py-2 border">IAM, Load Balancer</td>
                <td className="px-4 py-2 border">Azure Active Directory</td>
                <td className="px-4 py-2 border">IAM & Admin</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Instructions */}
        <div className="mb-8 p-5 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-green-700 mb-2">
            Steps to Explore Cloud Consoles
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Open the AWS, Azure, or GCP console using your free account.</li>
            <li>Navigate through the dashboard to see available services.</li>
            <li>Check out billing, usage, and monitoring features.</li>
            <li>Explore key service areas: Compute, Storage, Database, Networking, and IAM.</li>
            <li>Take note of service names and understand their purpose.</li>
          </ul>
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

export default Experiment43;
