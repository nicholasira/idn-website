"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Determine if we're on a light background page (about, services, leaders)
  const isLightBg =
    pathname === "/about" ||
    pathname === "/services" ||
    pathname === "/leaders";

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className="absolute top-6 left-0 w-full z-50 px-4 md:px-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto font-crimson">
          {/* Desktop Navigation - Hidden on mobile */}
          <div
            className={`hidden md:flex gap-8 rounded-full backdrop-blur-md px-4 py-2 shadow-sm ${
              isLightBg ? "bg-gray-50/20" : "bg-white/20"
            }`}
          >
            <Link
              href="/"
              className={`py-3 px-5 rounded-full font-normal text-sm cursor-pointer transition-colors ${
                pathname === "/" || pathname === "/home"
                  ? "bg-[#0239FE] text-white"
                  : isLightBg
                    ? "text-black"
                    : "text-black"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`py-3 px-5 rounded-full font-normal text-sm cursor-pointer transition-colors ${
                pathname === "/about"
                  ? "bg-[#0239FE] text-white"
                  : isLightBg
                    ? "text-black"
                    : "text-black"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/services"
              className={`py-3 px-5 rounded-full font-normal text-sm cursor-pointer transition-colors ${
                pathname === "/services"
                  ? "bg-[#0239FE] text-white"
                  : isLightBg
                    ? "text-black"
                    : "text-black"
              }`}
            >
              Services
            </Link>
            <Link
              href="/leaders"
              className={`py-3 px-5 rounded-full font-normal text-sm cursor-pointer transition-colors ${
                pathname === "/leaders"
                  ? "bg-[#0239FE] text-white"
                  : isLightBg
                    ? "text-black"
                    : "text-black"
              }`}
            >
              Leaders
            </Link>
          </div>

          {/* Logo/Brand Space for Mobile */}
          <div className="md:hidden">
            <span
              className={`font-bold text-lg ${isLightBg ? "text-black" : "text-white"}`}
            >
              LOGO
            </span>
          </div>

          {/* Desktop Contact Button - Hidden on mobile */}
          <Link
            href="/contact"
            className={`hidden md:block rounded-full font-semibold px-5 py-3 text-sm transition-colors ${
              isLightBg ? "bg-[#0239FE] text-white" : "bg-white text-[#120ECF]"
            }`}
          >
            Contact Us
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden rounded-full backdrop-blur-md p-2 transition-colors ${
              isLightBg ? "bg-[#0239FE] text-white" : "bg-white/20 text-white"
            }`}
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
          <div
            className={`mt-4 rounded-2xl backdrop-blur-md shadow-lg p-4 max-w-7xl mx-auto ${
              isLightBg ? "bg-white/40" : "bg-white/20"
            }`}
          >
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className={`py-3 px-4 rounded-full text-sm cursor-pointer transition-colors ${
                  pathname === "/" || pathname === "/home"
                    ? "bg-[#0239FE] text-white"
                    : isLightBg
                      ? "text-black"
                      : "text-white"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`py-3 px-4 rounded-full text-sm cursor-pointer transition-colors ${
                  pathname === "/about"
                    ? "bg-[#0239FE] text-white"
                    : isLightBg
                      ? "text-black"
                      : "text-white"
                }`}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className={`py-3 px-4 rounded-full text-sm cursor-pointer transition-colors ${
                  pathname === "/services"
                    ? "bg-[#0239FE] text-white"
                    : isLightBg
                      ? "text-black"
                      : "text-white"
                }`}
              >
                Services
              </Link>
              <Link
                href="/leaders"
                className={`py-3 px-4 rounded-full text-sm cursor-pointer transition-colors ${
                  pathname === "/leaders"
                    ? "bg-[#0239FE] text-white"
                    : isLightBg
                      ? "text-black"
                      : "text-white"
                }`}
              >
                Leaders
              </Link>
              <Link
                href="/contact"
                className={`mt-2 rounded-full backdrop-blur-md px-4 py-3 text-sm transition-colors block text-center font-bold ${
                  isLightBg
                    ? "bg-[#0239FE]/20 text-black"
                    : "bg-white/20 text-white"
                }`}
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
