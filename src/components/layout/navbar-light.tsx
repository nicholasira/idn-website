"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function NavbarLight() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className="fixed top-6 left-0 w-full z-50 px-4 md:px-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto font-crimson">
          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden md:flex gap-6 rounded-full bg-gray-50/20 backdrop-blur-md px-6 py-2 shadow-md">
            <Link
              href="/"
              className="text-black hover:bg-[#0239FE] hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="bg-[#0239FE] text-white py-1 px-4 rounded-full text-sm cursor-pointer hover:bg-blue-700 transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/services"
              className="text-black hover:bg-[#0239FE] hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer transition-colors"
            >
              Services
            </Link>
            <Link
              href="/leaders"
              className="text-black hover:bg-[#0239FE] hover:text-white py-1 px-2 rounded-full text-sm cursor-pointer transition-colors"
            >
              Leaders
            </Link>
          </div>

          {/* Logo/Brand Space for Mobile */}
          <div className="md:hidden">
            <span className="text-black font-bold text-lg">LOGO</span>
          </div>

          {/* Desktop Contact Button - Hidden on mobile */}
          <Link
            href="/contact"
            className="hidden md:block rounded-full bg-[#0239FE]/40  backdrop-blur-md font-semibold hover:bg-blue-700 text-white px-6 py-2 text-sm transition-colors"
          >
            Contact Us
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden rounded-full bg-[#0239FE] p-2 text-white hover:bg-blue-700 transition-colors"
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
          <div className="mt-4 rounded-2xl bg-white/40 backdrop-blur-md shadow-lg p-4 max-w-7xl mx-auto">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="hover:bg-[#0239FE] hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-black transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="bg-[#0239FE] text-white py-3 px-4 rounded-full text-sm cursor-pointer hover:bg-blue-700 transition-colors font-semibold"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="hover:bg-[#0239FE] hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-black transition-colors"
              >
                Services
              </Link>
              <Link
                href="/leaders"
                className="hover:bg-[#0239FE] hover:text-white py-3 px-4 rounded-full text-sm cursor-pointer text-black transition-colors"
              >
                Leaders
              </Link>
              <Link
                href="/contact"
                className="mt-2 rounded-full bg-[#0239FE]/20 backdrop-blur-md hover:bg-blue-700 text-white px-4 py-3 text-sm transition-colors block text-center font-bold"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
