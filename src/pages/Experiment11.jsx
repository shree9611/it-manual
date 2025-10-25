import React from "react";
import { Link } from "react-router-dom";
import { FaGlobe } from "react-icons/fa";

const Experiment11 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.5 - Design, Develop and Host a Personal Website
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to create and publish a personal website using free platforms like Wix or WordPress.
        </p>

        {/* Wix Section */}
        <div className="mb-8 p-4 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-blue-700 mb-3">
            <FaGlobe /> Option 1: Using Wix
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Sign up or log in to <b>Wix</b> at www.wix.com.</li>
            <li>Click "Create New Site" and select a template (personal, portfolio, blog, etc.).</li>
            <li>Customize the template using the drag-and-drop editor:
              <ul className="list-disc pl-6 mt-1">
                <li>Add text, images, and videos.</li>
                <li>Modify sections like About, Contact, Portfolio.</li>
                <li>Adjust fonts, colors, and layout to match your style.</li>
              </ul>
            </li>
            <li>Preview your website on desktop and mobile.</li>
            <li>Publish your website; a free subdomain like <b>yourname.wixsite.com</b> will be provided.</li>
            <li>Access and share your website link.</li>
          </ol>
        </div>

        {/* WordPress Section */}
        <div className="mb-8 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-green-700 mb-3">
            <FaGlobe /> Option 2: Using WordPress
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>Sign up or log in to <b>WordPress</b> at www.wordpress.com.</li>
            <li>Create a new site and select a free theme that matches your style.</li>
            <li>Customize the theme:
              <ul className="list-disc pl-6 mt-1">
                <li>Adjust fonts, colors, and layout.</li>
                <li>Add pages like Home, About, Contact, Blog.</li>
              </ul>
            </li>
            <li>Add content using "Add New Post" or "Add New Page":
              <ul className="list-disc pl-6 mt-1">
                <li>Insert text, images, videos, and links.</li>
              </ul>
            </li>
            <li>Preview the website and make necessary adjustments.</li>
            <li>Publish your website; a free subdomain like <b>yourname.wordpress.com</b> will be provided.</li>
            <li>Access and share your website link.</li>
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

export default Experiment11;
