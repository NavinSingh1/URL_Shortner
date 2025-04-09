import * as React from "react";
import { NavLink } from "react-router-dom"; // Import NavLink
import { useAuth0 } from "@auth0/auth0-react";

const Header: React.FunctionComponent = () => {
  const { user, loginWithRedirect, isAuthenticated, logout } = useAuth0();

  return (
    <div className="bg-slate-900">
      <div className="container p-4 mx-auto flex justify-between items-center">
        {/* Logo (Redirects to Home) */}
        <nav className="py-4">
          <NavLink to="/" className="text-lg text-white font-bold hover:text-blue-400 transition duration-300">
            URL Shortener
          </NavLink>
        </nav>

        {/* About & Contact Us Section */}
        <div className="flex gap-9 text-white font-semibold ml-30">
          <NavLink to="/about" className="hover:text-blue-400 transition duration-300">
            About
          </NavLink>
          <NavLink to="/contact" className="hover:text-blue-400 transition duration-300">
            Contact Us
          </NavLink>
        </div>

        {/* Authentication Section */}
        {!isAuthenticated ? (
          <div className="flex gap-4">
            <button
              onClick={loginWithRedirect}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition duration-300 cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={loginWithRedirect}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition duration-300 cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <span className="text-white text-sm">{`Welcome, ${user?.name || "User"}`}</span>
            <button
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md cursor-pointer"
            >
              Log Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
