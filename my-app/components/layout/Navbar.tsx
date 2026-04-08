"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-gradient-to-r from-[#2b1f1f]/95 via-[#3b2f2f]/90 to-[#2b1f1f]/95 text-[#f5e6d3] border-b border-[#5a4444]/30 shadow-lg">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-wider bg-gradient-to-r from-[#f5e6d3] to-[#e6c7a1] bg-clip-text text-transparent cursor-pointer">
          Cherry Tree
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative group transition duration-300"
            >
              <span className="group-hover:text-[#e6c7a1]">
                {link.name}
              </span>

              {/* Animated underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-[#e6c7a1] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center space-y-6 py-6 bg-[#3b2f2f]/95 backdrop-blur-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-lg hover:text-[#e6c7a1] transition"
            >
              {link.name}
            </Link>
          ))}

          <button className="bg-[#e6c7a1] text-[#3b2f2f] px-6 py-2 rounded-full font-semibold hover:bg-[#f5e6d3] transition">
            Book Table
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;