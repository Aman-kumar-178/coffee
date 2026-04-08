"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Aman",
    text: "Amazing vibe and coffee! Loved it ❤️",
    rating: 5,
  },
  {
    name: "Riya",
    text: "Best cafe experience in the city!",
    rating: 5,
  },
  {
    name: "Rahul",
    text: "The desserts are absolutely delicious.",
    rating: 4,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-24 bg-[#FFF6EF] px-6 overflow-hidden"
    >
      {/* Background Blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-200 rounded-full blur-3xl opacity-30"></div>

      {/* Floating Stickers */}
      <div className="absolute top-24 left-10 text-5xl animate-bounce">
        ☕
      </div>

      <div className="absolute bottom-24 right-16 text-5xl animate-pulse">
        🍰
      </div>

      <div className="absolute top-40 right-32 text-4xl animate-bounce delay-200">
        🥐
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#2B1E1E]">
          What Our Customers Say
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Real experiences from our lovely guests who enjoy
          the coffee, ambience and desserts at Cherry Tree Cafe.
        </p>
      </motion.div>

      {/* Reviews Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            {/* Stars */}
            <div className="flex mb-4 text-yellow-400">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i}>⭐</span>
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-700 italic mb-6">
              "{review.text}"
            </p>

            {/* Name */}
            <h4 className="font-semibold text-[#2B1E1E]">
              — {review.name}
            </h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}