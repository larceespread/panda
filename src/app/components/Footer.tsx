import Link from "next/link";
import { Mail, Phone, MapPin, Facebook } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#1B5E20] text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo.jpg"
                  alt="PANDA Construction Essentials Logo"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold">PANDA</h2>
                <p className="text-sm text-gray-300">Construction Essentials</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Quality building materials engineered to elevate construction
              standards. Trusted by professionals nationwide.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.facebook.com/pandaconstructionessentials"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <span className="text-gray-300 text-sm">Visit our Facebook</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={20} className="text-white flex-shrink-0 mt-1" />
                <a
                  href="mailto:PANDAMANUFACTURINGCORP@GMAIL.COM"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  PANDAMANUFACTURINGCORP@GMAIL.COM
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="text-white flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-sm">+63 (2) 8123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-white flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-sm">
                  Davao City, Philippines
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} PANDA Construction Essentials. All
            rights reserved.
          </p>
          <p className="text-gray-300 text-sm">
            Pag Tukod Sa Kalidad, Nga Masaligan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
