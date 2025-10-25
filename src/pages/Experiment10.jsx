import React from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

const Experiment10 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.4 - Using a Search Engine Effectively:Search for "How does aSearch Engine works?"
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to use a search engine efficiently to find accurate and reliable information.
        </p>

        {/* Steps Section */}
        <div className="mb-8 p-4 border-l-4 border-indigo-500 bg-indigo-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-indigo-700 mb-3">
            <FaSearch /> Steps to Search Effectively
          </h2>

          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Open a web browser like Google Chrome or Microsoft Edge.</li>
            <li>In the address bar, type: <b>www.google.com</b></li>
            <li>In the search box, type: <b>"How does a Search Engine work?"</b></li>
            <li>Press Enter to view search results.</li>
            <li>Review the results and click on reliable sources such as:
              <ul className="list-disc pl-6 mt-1">
                <li>Google Search Central</li>
                <li>Wikipedia</li>
                <li>Educational websites like Khan Academy or Britannica</li>
              </ul>
            </li>
            <li>Read and note down:
              <ul className="list-disc pl-6 mt-1">
                <li>What is a search engine</li>
                <li>What are crawlers/spiders?</li>
                <li>What is indexing?</li>
                <li>How does a search engine rank results?</li>
              </ul>
            </li>
          </ol>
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

export default Experiment10;
