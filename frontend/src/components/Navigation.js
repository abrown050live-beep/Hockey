import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/programs", label: "Programs" },
    { path: "/register", label: "Register" },
    { path: "/gallery", label: "Gallery" },
    { path: "/payment", label: "Payment" },
  ];

  return (
    <nav className="bg-[#0A1128] border-b-4 border-[#00E055]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3" data-testid="nav-logo-link">
            <img 
              src="https://customer-assets.emergentagent.com/job_hockey-training-1/artifacts/0la61m6f_IMG-20251230-WA0011.jpg" 
              alt="Thee Honourable Hockey Academy Logo" 
              className="h-14 w-14 object-contain"
            />
            <h1 className="text-white text-xl sm:text-2xl font-anton uppercase tracking-wider">
              Thee Honourable Hockey Academy
            </h1>
          </Link>

          <div className="hidden md:flex space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-${link.label.toLowerCase()}-link`}
                className={`px-4 py-2 font-manrope font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-[#00E055] border-b-2 border-[#00E055]"
                    : "text-white hover:text-[#00E055]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            data-testid="nav-mobile-menu-button"
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0A1128] border-t border-[#00E055]/20" data-testid="nav-mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-mobile-${link.label.toLowerCase()}-link`}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 font-manrope font-medium ${
                  isActive(link.path)
                    ? "text-[#00E055] border-l-4 border-[#00E055]"
                    : "text-white hover:text-[#00E055]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;