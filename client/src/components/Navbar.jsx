import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const user = { name: "Ayush" };

  const navigate = useNavigate();

  const logoutUser = () => {
    navigate("/");
  };

  return (
    <div className="shadow bg-white">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all">
        <Link to={"/"}>
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>

        <div className="flex flex-row items-center gap-3 sm:gap-5">
          <p className="text-gray-700 font-medium whitespace-nowrap flex items-center">
            Hi, <span className="text-indigo-600 ml-1">{user?.name}</span>
          </p>

          <button
            onClick={logoutUser}
            className="border border-gray-300 bg-white px-5 sm:px-6 py-2 rounded-full text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition duration-200 active:scale-95 whitespace-nowrap shrink-0"
          >
            Log Out
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
