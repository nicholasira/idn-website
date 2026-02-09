"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // Determine if we're on a blue footer page (about, services, leaders)
  const isBlueBg =
    pathname === "/about" ||
    pathname === "/services" ||
    pathname === "/leaders";
  return (
    <footer
      className={`${isBlueBg ? "bg-[#0239FE] text-white" : "bg-white border-t border-gray-200"}`}
    >
      {/* Blue Banner - Only on home page */}
      {!isBlueBg && <div className="bg-[#0239FE] h-40 w-full"></div>}

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Address Section */}
          <div>
            {/* Logo - Only show on home page */}
            {!isBlueBg && (
              <div className="mb-2">
                <Image
                  src="/safey.svg"
                  alt="Company Logo"
                  width={120}
                  height={60}
                  className="h-20 md:h-24 w-auto"
                />
              </div>
            )}

            <h3
              className={`text-lg font-bold mb-4 font-crimson ${isBlueBg ? "text-white" : "text-black"}`}
            >
              Address
            </h3>
            <p
              className={`text-sm mb-6 font-dm ${isBlueBg ? "text-white/90" : "text-black"}`}
            >
              Plot 952, CO2 Gwarimpa 2 Abuja, Nigeria
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <Link
                href="https://facebook.com"
                className={`w-10 h-10 rounded-full flex items-center justify-center active:bg-blue-700 transition-colors ${
                  isBlueBg
                    ? "bg-white text-[#0239FE]"
                    : "bg-[#0239FE] text-white"
                }`}
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="https://instagram.com"
                className={`w-10 h-10 rounded-full flex items-center justify-center active:bg-blue-700 transition-colors ${
                  isBlueBg
                    ? "bg-white text-[#0239FE]"
                    : "bg-[#0239FE] text-white"
                }`}
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://twitter.com"
                className={`w-10 h-10 rounded-full flex items-center justify-center active:bg-blue-700 transition-colors ${
                  isBlueBg
                    ? "bg-white text-[#0239FE]"
                    : "bg-[#0239FE] text-white"
                }`}
              >
                <Twitter size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className={`text-base md:text-lg font-bold mb-4 font-crimson ${isBlueBg ? "text-white" : "text-black"}`}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              className={`text-base md:text-lg font-bold mb-4 font-crimson ${isBlueBg ? "text-white" : "text-black"}`}
            >
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/solutions/power"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Alternative Power Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/networking"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Networking Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/software"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Software & Digital Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3
              className={`text-base md:text-lg font-bold mb-4 font-crimson ${isBlueBg ? "text-white" : "text-black"}`}
            >
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/terms"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Privacy & Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/registration"
                  className={`text-sm transition-colors font-dm ${
                    isBlueBg
                      ? "text-white/90 active:text-white"
                      : "text-black active:text-[#0239FE]"
                  }`}
                >
                  Company Registration
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
