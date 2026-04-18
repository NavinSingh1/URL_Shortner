import * as React from "react";
import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { FaLink, FaBars, FaTimes } from "react-icons/fa";

const Header: React.FunctionComponent = () => {
  const { user, loginWithRedirect, isAuthenticated, logout } = useAuth0();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-indigo-400"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-dark shadow-lg shadow-black/20"
          : "bg-[#0f172a]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow duration-300">
              <FaLink className="text-white text-sm" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Snip<span className="text-indigo-400">URL</span>
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
            )}
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <button
                  onClick={() => loginWithRedirect()}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 px-4 py-2 cursor-pointer"
                >
                  Log In
                </button>
                <button
                  onClick={() => loginWithRedirect()}
                  className="text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 px-5 py-2 rounded-lg shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer"
                >
                  Sign Up Free
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <span className="text-sm text-gray-300 max-w-[120px] truncate">
                    {user?.name || "User"}
                  </span>
                </div>
                <button
                  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  className="text-sm font-medium text-gray-400 hover:text-red-400 transition-colors duration-200 px-3 py-2 cursor-pointer"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gray-300 hover:text-white p-2 cursor-pointer"
          >
            {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-dark border-t border-white/10 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={linkClass}>
              Home
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" onClick={() => setMobileOpen(false)} className={linkClass}>
                Dashboard
              </NavLink>
            )}
            <NavLink to="/about" onClick={() => setMobileOpen(false)} className={linkClass}>
              About
            </NavLink>
            <NavLink to="/contact" onClick={() => setMobileOpen(false)} className={linkClass}>
              Contact
            </NavLink>
            <div className="pt-3 border-t border-white/10">
              {!isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => loginWithRedirect()}
                    className="w-full text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 rounded-lg cursor-pointer"
                  >
                    Sign Up / Log In
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  className="w-full text-sm text-red-400 hover:text-red-300 py-2 cursor-pointer"
                >
                  Log Out
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
