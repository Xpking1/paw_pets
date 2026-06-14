"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#location" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md py-3" : "bg-white py-5"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[var(--color-medical-blue)] flex items-center justify-center text-white font-bold text-xl">
              HP
            </div>
            <span className="text-xl font-bold text-[var(--color-dark-gray)]">
              Healthy Paws<span className="text-[var(--color-pet-green)]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-gray-600 hover:text-[var(--color-medical-blue)] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-4">
              <a href="tel:+919902972191" className="flex items-center gap-2 text-sm font-semibold text-[var(--color-dark-gray)] hover:text-[var(--color-medical-blue)] transition-colors">
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
              <a href="#book" className="flex items-center gap-2 bg-[var(--color-medical-blue)] hover:bg-[var(--color-medical-blue-hover)] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm shadow-blue-200">
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-[var(--color-medical-blue)] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block text-base font-medium text-gray-700 hover:text-[var(--color-medical-blue)]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-gray-100">
            <a href="tel:+919902972191" className="flex items-center justify-center gap-2 w-full border border-[var(--color-medical-blue)] text-[var(--color-medical-blue)] px-4 py-3 rounded-xl font-medium">
              <Phone className="w-5 h-5" />
              Call +91 99029 72191
            </a>
            <a href="#book" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full bg-[var(--color-medical-blue)] text-white px-4 py-3 rounded-xl font-medium shadow-md shadow-blue-200">
              <Calendar className="w-5 h-5" />
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
