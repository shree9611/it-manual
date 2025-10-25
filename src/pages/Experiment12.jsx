import React from "react";
import { Link } from "react-router-dom";
import { FaWifi } from "react-icons/fa";

const Experiment12 = () => {
  return (
    <div className="bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-2xl border border-gray-200">

        <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
          Experiment 2.6 - Test Internet Speed
        </h1>

        <p className="mb-6 text-gray-700 leading-relaxed text-center">
          Learn how to test your internet connection speed using both web-based and app-based tools.
        </p>

        {/* Web-Based Speed Test Section */}
        <div className="mb-8 p-4 border-l-4 border-blue-500 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-blue-700 mb-3">
            <FaWifi /> Web-Based Speed Test (e.g., Speedtest by Ookla)
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>
              <b>Open a Web Browser:</b> Launch a browser such as Google Chrome or Mozilla Firefox.
            </li>
            <li>
              <b>Visit the Speed Test Website:</b> Go to 
              {" "}
              <a
                href="https://www.speedtest.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Speedtest by Ookla
              </a>.
            </li>
            <li>
              <b>Start the Test:</b> Click on the <b>"Go"</b> or <b>"Begin Test"</b> button.
            </li>
            <li>
              <b>Wait for Results:</b> The test will measure <b>download speed</b>, <b>upload speed</b>, and <b>ping</b>.
            </li>
            <li>
              <b>Analyze the Results:</b> Review your <b>download</b> and <b>upload</b> speeds in Mbps, and <b>ping</b> in ms.
            </li>
            <li>
              <b>Repeat (Optional):</b> For accuracy, perform the test multiple times and compare results.
            </li>
          </ol>
        </div>

        {/* App-Based Speed Test Section */}
        <div className="mb-8 p-4 border-l-4 border-green-500 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-semibold flex items-center gap-2 text-green-700 mb-3">
            <FaWifi /> Using an Internet Speed Test App
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>
              <b>Download the App:</b> Install a speed test app such as 
              {" "}
              <a
                href="https://play.google.com/store/apps/details?id=org.zwanoo.android.speedtest"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 underline"
              >
                Speedtest by Ookla
              </a>{" "}
              or 
              {" "}
              <a
                href="https://play.google.com/store/apps/details?id=com.netflix.Speedtest"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 underline"
              >
                FAST Speed Test
              </a>{" "}
              from your device’s app store.
            </li>
            <li>
              <b>Open the App:</b> Launch the installed app on your phone or tablet.
            </li>
            <li>
              <b>Start the Test:</b> Tap on the <b>"Go"</b> or <b>"Start"</b> button to begin the speed test.
            </li>
            <li>
              <b>Wait for Results:</b> The app will measure <b>download speed</b>, <b>upload speed</b>, and <b>ping</b>.
            </li>
            <li>
              <b>Review the Results:</b> Check the recorded speeds and assess whether they meet your network requirements.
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

export default Experiment12;
