"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 px-4 md:px-6 py-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto font-crimson">
          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden md:flex gap-6 rounded-full bg-white/20 backdrop-blur-md px-6 py-2 shadow-sm">
            <a className="text-black hover:bg-blue-600 hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer">
              Home
            </a>
            <a className="text-black hover:bg-blue-600 hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer">
              About Us
            </a>
            <a className="text-black hover:bg-blue-600 hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer">
              Services
            </a>
            <a className="text-black hover:bg-blue-600 hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer">
              Leaders
            </a>
          </div>

          {/* Logo/Brand Space for Mobile */}
          <div className="md:hidden">
            <span className="text-white font-bold text-lg">LOGO</span>
          </div>

          {/* Desktop Contact Button - Hidden on mobile */}
          <button className="hidden md:block rounded-full bg-white font-bold hover:bg-blue-600 hover:text-white text-[#120ECF] px-4 py-2 text-sm">
            Contact Us
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden rounded-full bg-white/20 backdrop-blur-md p-2 text-white hover:bg-blue-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu - Slide down from top */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-4 rounded-2xl bg-white/20 backdrop-blur-md shadow-lg p-4 max-w-7xl mx-auto">
            <div className="flex flex-col gap-2">
              <a className="  hover:bg-blue-600 hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-white transition-colors">
                Home
              </a>
              <a className=" hover:bg-blue-600 hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-white transition-colors">
                About Us
              </a>
              <a className="hover:bg-blue-600 hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-white transition-colors">
                Services
              </a>
              <a className=" hover:bg-blue-600 hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-white transition-colors">
                Leaders
              </a>
              <button className="mt-2 rounded-full bg-white/30 hover:bg-blue-600 hover:text-white text-white px-4 py-3 text-sm transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
