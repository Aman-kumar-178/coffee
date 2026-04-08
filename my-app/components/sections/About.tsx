"use client";

import React from "react";
import { Coffee, CakeSlice, Heart } from "lucide-react";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#f9f5f1] px-6">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >

        {/* Image */}
        <motion.div variants={item} className="relative">
          <motion.img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24"
            alt="Cafe"
            className="rounded-3xl shadow-xl"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />

          {/* Highlight */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute -bottom-6 -right-6 bg-[#c08955] text-white p-6 rounded-2xl shadow-lg"
          >
            <p className="text-lg font-semibold">25+ Cake Flavors</p>
            <p className="text-sm opacity-90">Freshly baked everyday 🍰</p>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div variants={item}>
          <span className="uppercase tracking-widest text-[#c08955] font-semibold">
            About Our Cafe
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-gray-800">
            A Cozy Place for Coffee Lovers
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8">
            At Cherry Tree Cafe, we serve more than just coffee — we create
            moments. Our cafe combines premium coffee beans, handcrafted
            desserts, and a cozy ambience that makes every visit special.
          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-3 gap-6">

            <motion.div
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow text-center hover:shadow-xl"
            >
              <Coffee className="mx-auto mb-3 text-[#c08955]" size={32} />
              <h4 className="font-semibold">Fresh Coffee</h4>
              <p className="text-sm text-gray-500">
                Premium beans brewed fresh every day
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow text-center hover:shadow-xl"
            >
              <CakeSlice className="mx-auto mb-3 text-[#c08955]" size={32} />
              <h4 className="font-semibold">25+ Cake Flavors</h4>
              <p className="text-sm text-gray-500">
                Wide variety of cakes & pastries
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow text-center hover:shadow-xl"
            >
              <Heart className="mx-auto mb-3 text-[#c08955]" size={32} />
              <h4 className="font-semibold">Cozy Ambience</h4>
              <p className="text-sm text-gray-500">
                Perfect place to relax and enjoy
              </p>
            </motion.div>

          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default About;