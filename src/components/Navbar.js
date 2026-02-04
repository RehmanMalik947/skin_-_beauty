import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isTreatmentsOpen, setIsTreatmentsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">S&B</span>
            </div>
            <span className="text-2xl font-display font-bold text-gray-800">
              Skin & Beauty
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200 flex items-center">
                Services
                <svg
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                  <Link
                    to="/facial-treatments"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Facial Treatments
                  </Link>
                  <Link
                    to="/body-massage"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Body Massage
                  </Link>
                  <Link
                    to="/hair-care"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Hair Care
                  </Link>
                </div>
              )}
            </div>

            {/* Treatments Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsTreatmentsOpen(true)}
              onMouseLeave={() => setIsTreatmentsOpen(false)}
            >
              <button className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200 flex items-center">
                Treatments
                <svg
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                    isTreatmentsOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isTreatmentsOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                  <Link
                    to="/skin-care"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Skin Care
                  </Link>
                  <Link
                    to="/makeup-services"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Makeup Services
                  </Link>
                  <Link
                    to="/nail-art"
                    className="block px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 transition-colors duration-200"
                  >
                    Nail Art
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/products"
              className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
            >
              Products
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
            >
              Contact
            </Link>
            <Link to="/contact" className="btn-primary">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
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

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200">
            <Link
              to="/"
              className="block py-3 text-gray-700 hover:text-pink-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <div className="py-3">
              <button
                className="text-gray-700 font-medium flex items-center justify-between w-full"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                Services
                <svg
                  className={`w-4 h-4 transition-transform ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isServicesOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link
                    to="/facial-treatments"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Facial Treatments
                  </Link>
                  <Link
                    to="/body-massage"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Body Massage
                  </Link>
                  <Link
                    to="/hair-care"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Hair Care
                  </Link>
                </div>
              )}
            </div>
            <div className="py-3">
              <button
                className="text-gray-700 font-medium flex items-center justify-between w-full"
                onClick={() => setIsTreatmentsOpen(!isTreatmentsOpen)}
              >
                Treatments
                <svg
                  className={`w-4 h-4 transition-transform ${
                    isTreatmentsOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isTreatmentsOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link
                    to="/skin-care"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Skin Care
                  </Link>
                  <Link
                    to="/makeup-services"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Makeup Services
                  </Link>
                  <Link
                    to="/nail-art"
                    className="block py-2 text-gray-600 hover:text-pink-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Nail Art
                  </Link>
                </div>
              )}
            </div>
            <Link
              to="/products"
              className="block py-3 text-gray-700 hover:text-pink-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/about"
              className="block py-3 text-gray-700 hover:text-pink-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block py-3 text-gray-700 hover:text-pink-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="btn-primary inline-block mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Appointment
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

