"use client";

import { useState } from "react";
import { Coffee } from "lucide-react";
import BookingModal from "../sections/BookingModal";

const CTA = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        className="relative py-32 px-6 flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Floating Icons */}
        <Coffee className="absolute top-20 left-20 opacity-20 animate-bounce w-12 h-12" />
        <Coffee className="absolute bottom-20 right-20 opacity-20 animate-pulse w-14 h-14" />

        {/* Content Card */}
        <div className="relative z-10 max-w-3xl mx-auto text-center backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-12 shadow-2xl">

          {/* Rating */}
          <div className="mb-4">
            <span className="bg-[#8B1E3F] px-4 py-1 rounded-full text-sm">
              ⭐ 4.9 Rating • 2000+ Happy Customers
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Visit Us in <span className="text-[#e8c7a0]">Hazratganj</span>
          </h2>

          <p className="text-lg text-gray-200 mb-10">
            Experience freshly brewed coffee, artisan desserts, and a cozy atmosphere made for unforgettable moments.
          </p>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-5 justify-center">

            {/* Book a Table */}
            <button
              onClick={() => setOpen(true)}
              className="bg-[#8B1E3F] px-8 py-3 rounded-full font-semibold hover:bg-[#6d1731] transition transform hover:scale-105 shadow-lg"
            >
              Book a Table
            </button>

            {/* Get Directions */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Hazratganj,Lucknow"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#c08955] px-8 py-3 rounded-full font-semibold hover:bg-[#a56f3d] transition transform hover:scale-105 shadow-lg"
            >
              Get Directions
            </a>

            {/* Order Now */}
            <a
              href="#menu"
              className="border border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              Order Now
            </a>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {open && <BookingModal isOpen={open} onClose={() => setOpen(false)} />}
    </>
  );
};

export default CTA;