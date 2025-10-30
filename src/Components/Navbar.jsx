import React from "react";
import logo from "../assets/logo.png";
import { FiSearch } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-transparent bg-opacity-50 backdrop-blur-sm ">
      <div>
        <img src={logo} className="h-7 w-20" />
      </div>
      <div className="flex gap-5">
      <div className="relative w-96">
        <button className="absolute left-2  top-1/2 transform -translate-y-1/2 text-gray-400 ">
          {" "}
          <FiSearch />
        </button>
        <div>
          <input
            type="text"
            placeholder="Search..."
            className="w-full border border-gray-400 bg-transparent text-white placeholder-gray-400 px-10 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <div className="absolute right-2  top-1/2 transform -translate-y-1/2">
            <button className="bg-yellow-500 text-black rounded-full p-2">
              <FiSearch />
            </button>
          </div>
        </div>
      </div>
      <Link to="uploadvideo">
        <button 
        className="text-black bg-yellow-500 font-medium px-3 py-1.5 rounded-md hover:bg-yellow-200 hover:text-yellow-900">Upload Video</button>
      </Link>
      </div>
      <div className="flex gap-3 pr-6 ">
        <Link to='/login' className="bg-white text-yellow-600 font-medium rounded-md px-3 py-1.5 border border-yellow-600 hover:bg-yellow-950 hover:text-yellow-600">
          Login
        </Link>
        <button className="text-black bg-yellow-500 font-medium rounded-md px-3 py-1.5 ">
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Navbar;
