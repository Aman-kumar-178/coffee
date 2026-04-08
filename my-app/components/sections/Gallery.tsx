
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200",
    title: "Signature Coffee",
    rotate: "-rotate-2",
  },
  {
    src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200",
    title: "Cafe Interior",
    rotate: "rotate-2",
  },
  {
      src: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200",
    title: "Blueberry Cheesecake",
    rotate: "-rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200",
    title: "Fresh Dessert",
    rotate: "rotate-3",
  },
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200",
    title: "Espresso Shot",
    rotate: "-rotate-3",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200",
    title: "Cafe Vibes",
    rotate: "rotate-1",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-24 bg-[#FFF6EF] px-6 overflow-hidden"
    >

      {/* Floating Stickers */}
      <div className="absolute top-16 left-16 text-5xl animate-bounce">
        ☕
      </div>

      <div className="absolute top-32 right-20 text-4xl animate-pulse">
        ✨
      </div>

      <div className="absolute bottom-20 left-20 text-5xl animate-bounce delay-200">
        🍃
      </div>

      <div className="absolute bottom-24 right-24 text-4xl animate-pulse">
        🫘
      </div>

      {/* Gradient blobs */}
      <div className="absolute -top-20 left-0 w-72 h-72 bg-pink-200 blur-3xl rounded-full opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-200 blur-3xl rounded-full opacity-40"></div>

      {/* Heading */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2B1E1E]">
          Moments at Cherry Tree
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          A glimpse of our cozy ambience, handcrafted coffee,
          and delightful desserts loved by our guests.
        </p>
      </div>

      {/* Layout */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 relative z-10">

        {images.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.07 }}
            onClick={() => setSelected(img.src)}
            className={`relative cursor-pointer group shadow-xl rounded-xl overflow-hidden ${img.rotate}`}
          >
            <Image
              src={img.src}
              alt={img.title}
              width={800}
              height={600}
              className="object-cover w-full h-[320px] group-hover:scale-110 transition duration-700"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <span className="text-white text-lg font-semibold tracking-wide">
                {img.title}
              </span>
            </div>
          </motion.div>
        ))}

      </div>

      {/* Popup */}
      {selected && (
        <motion.div
          onClick={() => setSelected(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6 backdrop-blur-md"
        >
          <motion.img
            src={selected}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-h-[85vh] rounded-xl"
          />
        </motion.div>
      )}
    </section>
  );
}