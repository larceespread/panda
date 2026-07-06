"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Package,
  Home,
  Info,
  Phone,
  Mail,
  Newspaper,
} from "lucide-react";
import Image from "next/image";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About Us", icon: Info },
    { href: "/products", label: "Products", icon: Package },
    { href: "/news", label: "News", icon: Newspaper },
    { href: "/contact", label: "Contact", icon: Phone },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo with Image */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-14 h-14 flex-shrink-0">
              <Image
                src="/logo.jpg"
                alt="Panda Construction Essentials Logo"
                fill
                className="object-contain rounded-full border-2 border-primary/20"
                priority
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-secondary leading-tight">
                PANDA
                <span className="block text-sm font-normal text-primary">
                  Construction Essentials
                </span>
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-secondary hover:text-primary font-medium transition-colors duration-300 relative group"
              >
                <span>{link.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <a
              href="mailto:PANDAMANUFACTURINGCORP@GMAIL.COM"
              className="btn-primary flex items-center gap-2 text-sm"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-secondary p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden fixed inset-x-0 top-20 bg-white shadow-lg transition-all duration-300 ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <nav className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 text-secondary hover:text-primary font-medium p-2 rounded-lg hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <link.icon size={20} />
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:PANDAMANUFACTURINGCORP@GMAIL.COM"
              className="btn-primary text-center"
              onClick={() => setIsOpen(false)}
            >
              Email Us
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
