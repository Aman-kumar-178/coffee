"use client";

import Image from "next/image";
import React, { useState } from "react";
import BookingModal from "../sections/BookingModal";

const Hero = () => {

  const [openBooking, setOpenBooking] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden"
      >
        {/* Background */}
        <Image
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2000"
          alt="Coffee Cafe"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 max-w-3xl px-6">

          <span className="text-sm md:text-base tracking-widest uppercase text-[#f3e5d8]">
            Premium Coffee & Bakery
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-4 mb-6 leading-tight">
            The Cherry <span className="text-[#e8c7a0]">Tree Cafe</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Experience freshly brewed coffee, handcrafted desserts,
            and a cozy atmosphere made for unforgettable moments.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            {/* MENU */}
            <button
              onClick={() => scrollToSection("menu")}
              className="bg-[#c08955] hover:bg-[#a56f3d] text-white px-8 py-3 rounded-full text-lg font-medium transition shadow-lg hover:scale-105"
            >
              View Menu
            </button>

            {/* BOOK TABLE */}
            <button
              onClick={() => setOpenBooking(true)}
              className="border border-white px-8 py-3 rounded-full text-lg hover:bg-white hover:text-black transition hover:scale-105"
            >
              Book a Table
            </button>

          </div>
        </div>
      </section>

      {/* Modal */}
      {openBooking && (
        <BookingModal
          isOpen={openBooking}
          onClose={() => setOpenBooking(false)}
        />
      )}
    </>
  );
};

export default Hero;