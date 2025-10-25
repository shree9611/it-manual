import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold">IT Lab Manual</h1>
      <Link to="/" className="hover:underline">Home</Link>
    </nav>
  );
};

export default Navbar;
