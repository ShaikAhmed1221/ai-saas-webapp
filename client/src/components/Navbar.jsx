import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location.pathname]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-6xl bg-gray-900 backdrop-blur-md border border-white/20 rounded-full shadow-xl px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold tracking-tight"
        >
          <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full animate-pulse"></div>
          <span className="text-white drop-shadow-sm">
            Creatix<span className="text-pink-500">AI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4 items-center">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-4 py-1 rounded-full font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Auth Section */}
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20 shadow-inner">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-white hover:bg-pink-500 transition"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M15 3h4a2 2 0 012 2v4M10 14l2-2m0 0l-2-2m2 2H3m13 7h4a2 2 0 002-2v-4" />
                  </svg>
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-white hover:bg-blue-500 transition"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                  Signup
                </Link>
              </>
            ) : (
              <Link
                to="/profile"
                className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-white hover:bg-green-500 transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" />
                </svg>
                Profile
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-gray-900/90 backdrop-blur-md rounded-xl p-4 flex flex-col space-y-3">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                location.pathname === link.path
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Auth Section */}
          <div className="flex flex-col gap-2 mt-2 bg-white/10 px-3 py-2 rounded-xl border border-white/20 shadow-inner">
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-white hover:bg-pink-500 transition"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M15 3h4a2 2 0 012 2v4M10 14l2-2m0 0l-2-2m2 2H3m13 7h4a2 2 0 002-2v-4" />
                  </svg>
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-white hover:bg-blue-500 transition"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 4v16m8-8H4" />
                  </svg>
                  Signup
                </Link>
              </>
            ) : (
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-white hover:bg-green-500 transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5.121 17.804A9 9 0 1112 21a9 9 0 01-6.879-3.196z" />
                </svg>
                Profile
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
