"use client";

import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f7efe5] text-[#4b3a2f] pt-14 pb-6 border-t border-[#e6d7c8]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Restaurant Info */}
        <div>
          <h2 className="text-2xl font-bold text-[#7a4f2b] mb-4">
            The Cherry Tree Cafe
          </h2>
          <p className="text-sm text-[#6b5a4c] leading-relaxed">
            Enjoy freshly brewed coffee, delicious pastries, and a warm
            cozy atmosphere. Perfect for friends, family, and memorable moments.
          </p>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3b2a1f]">
            Location
          </h3>

          <div className="flex items-start gap-3 text-sm text-[#6b5a4c]">
            <MapPin size={18} className="text-[#7a4f2b]" />
            <p>
              Hazratganj, <br />
              Lucknow, Uttar Pradesh, India
            </p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3b2a1f]">
            Contact
          </h3>

          <div className="flex items-center gap-3 mb-3 text-sm text-[#6b5a4c]">
            <Phone size={18} className="text-[#7a4f2b]" />
            <p>+91 98765 43210</p>
          </div>

          <div className="flex items-start gap-3 text-sm text-[#6b5a4c]">
            <Clock size={18} className="text-[#7a4f2b]" />
            <p>
              Mon - Sun <br />
              9:00 AM – 11:00 PM
            </p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3b2a1f]">
            Follow Us
          </h3>

          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#ede0d4] rounded-full hover:bg-[#7a4f2b] hover:text-white transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#ede0d4] rounded-full hover:bg-[#7a4f2b] hover:text-white transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#ede0d4] rounded-full hover:bg-[#7a4f2b] hover:text-white transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-[#e6d7c8] mt-10 pt-6 text-center text-sm text-[#7b6a5c]">
        © 2026 The Cherry Tree Cafe — All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;