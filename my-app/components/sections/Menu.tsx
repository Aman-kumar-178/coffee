"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type MenuItem = {
  name: string;
  price: string;
  image: string;
  desc: string;
};

const menuData: Record<string, MenuItem[]> = {
  Coffee: [
    {
      name: "Cappuccino",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200",
      desc: "Rich espresso blended with steamed milk and creamy foam.",
    },
    {
      name: "Latte",
      price: "₹179",
      image:
"https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200",
      desc: "Smooth espresso mixed with silky milk for a balanced taste.",
    },
    {
      name: "Espresso",
      price: "₹149",
      image:
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200",
      desc: "Strong and bold espresso shot for coffee lovers.",
    },
  ],

  Desserts: [
    {
      name: "Chocolate Cake",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200",
      desc: "Moist chocolate cake layered with rich chocolate cream.",
    },
    {
      name: "Blueberry Cheesecake",
      price: "₹249",
      image:
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200",
      desc: "Creamy cheesecake topped with fresh blueberry sauce.",
    },
  ],

  FastFood: [
    {
      name: "Veg Pizza",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1200",
      desc: "Crispy pizza topped with fresh vegetables and cheese.",
    },
  ],

  Beverages: [
    {
      name: "Strawberry Shake",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?q=80&w=1200",
      desc: "Fresh strawberry milkshake topped with cream.",
    },
  ],
};

const categories = Object.keys(menuData);

export default function Menu() {
  const [active, setActive] = useState<string>("Coffee");
  const [selected, setSelected] = useState<MenuItem | null>(null);

  return (
    <section
      id="menu"
      className="relative py-24 bg-gradient-to-b from-[#FFF6EF] to-[#ffe9d6] px-6 text-center overflow-hidden"
    >

      {/* Stickers */}
      <div className="absolute top-20 left-20 text-5xl animate-bounce">☕</div>
      <div className="absolute bottom-20 right-20 text-5xl animate-pulse">🍰</div>

      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#2B1E1E]">
        Our Signature Menu
      </h2>

      <p className="text-gray-600 mb-12 max-w-xl mx-auto">
        Explore our handcrafted coffee, delicious desserts and cafe favorites
        made with love.
      </p>

      {/* CATEGORY BUTTONS */}
      <div className="flex justify-center flex-wrap gap-4 mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all
            ${
              active === cat
                ? "bg-[#8B1E3F] text-white shadow-lg scale-105"
                : "bg-white border hover:bg-[#fff0e5]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENU GRID */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {menuData[active].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            onClick={() => setSelected(item)}
            className="cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
          >

            {/* IMAGE */}
            <div className="relative w-full h-60">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              {/* PRICE BADGE */}
              <span className="absolute top-4 right-4 bg-[#8B1E3F] text-white text-sm px-3 py-1 rounded-full shadow">
                {item.price}
              </span>
            </div>

            {/* TEXT */}
            <div className="p-6 text-left">
              <h3 className="text-xl font-bold text-[#2B1E1E] mb-2">
                {item.name}
              </h3>

              <p className="text-gray-600 text-sm line-clamp-2">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-md w-full overflow-hidden"
          >

            <div className="relative w-full h-64">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6 text-left">

              <h3 className="text-2xl font-bold mb-2">
                {selected.name}
              </h3>

              <p className="text-gray-600 mb-4">
                {selected.desc}
              </p>

              <p className="text-[#8B1E3F] text-xl font-bold mb-6">
                {selected.price}
              </p>

              <button className="w-full bg-[#8B1E3F] text-white py-3 rounded-xl hover:bg-[#6f1631] transition">
                Add to Order
              </button>

            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}