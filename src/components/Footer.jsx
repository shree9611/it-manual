import React from "react";
import { FaEnvelope } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-indigo-700 text-white py-5 mt-10">
    <div className="max-w-5xl mx-auto text-center text-sm space-y-3">

      <p className="text-base font-semibold">
        © 2025 Karnataka Govt Polytechnic, Mangaluru
      </p>

      <p className="text-gray-200">Developed by:</p>
      <div className="flex flex-wrap justify-center gap-4 font-medium">
        <span>Vidyashree R</span>
        <span>Harshika</span>
        <span>Sushmitha R D</span>
        <span>Swathi</span>
        <span>Prapthi</span>
      </div>

      {/* Clickable Email */}
      <div className="flex items-center justify-center gap-2 text-sm mt-2">
        <FaEnvelope className="text-white" />
        <span>
          Contact:{" "}
          <a
            href="mailto:V9977457@gmail.com?subject=Hello%20from%20Your%20Website&body=Type%20your%20message%20here"
            className="underline hover:text-gray-200"
          >
            V9977457@gmail.com
          </a>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
