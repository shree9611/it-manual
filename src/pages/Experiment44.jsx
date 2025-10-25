import React from "react";
import { Link } from "react-router-dom";
import { FaAws, FaMicrosoft, FaGoogle } from "react-icons/fa";

const Experiment44 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 9.3 – Cloud Storage: Upload and Download Files
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          In this experiment, you'll create cloud storage buckets/containers and upload or download files on AWS, Azure, and Google Cloud Platform.
        </p>

        {/* AWS S3 */}
        <div className="mb-8 p-5 border-l-4 border-orange-500 bg-orange-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-orange-700 mb-2 flex items-center gap-2">
            <FaAws /> AWS S3 Storage
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Go to AWS Console and search for S3.</li>
            <li>Click on "Create Bucket".</li>
            <li>Name the bucket (e.g., student-files) and choose a region (e.g., Asia Pacific - Mumbai).</li>
            <li>Leave other settings as default and click "Create Bucket".</li>
            <li>Click the new bucket → Objects tab → Click "Upload".</li>
            <li>Select a local file → Click "Upload".</li>
            <li>To download: Click the file → Click "Download".</li>
          </ol>
        </div>

        {/* Azure Blob Storage */}
        <div className="mb-8 p-5 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-blue-700 mb-2 flex items-center gap-2">
            <FaMicrosoft /> Azure Blob Storage
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open Azure Portal and search for Storage Accounts.</li>
            <li>Click "Create", provide a name and resource group, select region, then "Review + Create".</li>
            <li>After creation, go to "Containers" → Add a new container (Blob: Anonymous or Private).</li>
            <li>Open container → Click "Upload" to add files.</li>
            <li>To download: Click file → Select "Download".</li>
          </ol>
        </div>

        {/* GCP Cloud Storage */}
        <div className="mb-8 p-5 border-l-4 border-red-500 bg-red-50 rounded-lg">
          <h2 className="text-2xl font-semibold text-red-700 mb-2 flex items-center gap-2">
            <FaGoogle /> GCP Cloud Storage
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-2">
            <li>Open GCP Console → Navigate to Cloud Storage.</li>
            <li>Click "Create Bucket".</li>
            <li>Provide a unique bucket name, choose region and default storage class → Click "Create".</li>
            <li>Click the bucket → Click "Upload Files" → Select and upload files.</li>
            <li>To download: Click the uploaded file → Select "Download".</li>
          </ol>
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

export default Experiment44;
