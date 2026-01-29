import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function FooterBlue() {
  return (
    <footer className="bg-[#0239FE] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Address Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-crimson">Address</h3>
            <p className="text-white/90 text-sm mb-6 font-dm">
              Plot 952, CO2 Gwarimpa 2 Abuja, Nigeria
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <Link
                href="https://facebook.com"
                className="bg-white text-[#0239FE] w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="https://instagram.com"
                className="bg-white text-[#0239FE] w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="https://twitter.com"
                className="bg-white text-[#0239FE] w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base md:text-lg font-bold mb-4 font-crimson">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-crimson">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/solutions/power"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Alternative Power Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/networking"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Networking Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/digital"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Software & Digital Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-crimson">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/terms"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
                >
                  Privacy & Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/registration"
                  className="text-white/90 hover:text-white text-sm transition-colors font-dm"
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
