import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Blue Banner */}
      <div className="bg-blue-600 h-40 w-full"></div>

      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Address Section */}
          <div>
            {/* Logo */}
            <div className="mb-2">
              <Image
                src="/safey.svg"
                alt="Company Logo"
                width={120}
                height={60}
                className="h-20 md:h-24 w-auto"
              />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-4 font-crimson">
              Address
            </h3>
            <p className="text-gray-600 text-sm mb-6 font-dm">
              Plot 952, CO2 Gwarimp2 Abuja, Nigeria
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <Link
                href="https://facebook.com"
                className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="https://instagram.com"
                className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://twitter.com"
                className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Twitter size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4 font-crimson">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4 font-crimson">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/solutions/power"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Alternative Power Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/networking"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Networking Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/software"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Software & Digital Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4 font-crimson">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
                >
                  Privacy & Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/registration"
                  className="text-gray-600 hover:text-blue-600 text-sm transition-colors font-dm"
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
