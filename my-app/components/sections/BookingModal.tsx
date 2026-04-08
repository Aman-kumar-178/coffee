"use client";

import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [payment, setPayment] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()} // prevent modal close on click inside
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl font-bold"
        >
          ✕
        </button>

        {!payment ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Book Your Table
            </h2>

            <input
              className="w-full border p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
              placeholder="Full Name"
            />

            <input
              className="w-full border p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
              placeholder="Phone Number"
            />

            <input
              type="date"
              className="w-full border p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
            />

            <input
              type="time"
              className="w-full border p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
            />

            <select className="w-full border p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
              <option>Guests</option>
              <option>1 Person</option>
              <option>2 People</option>
              <option>4 People</option>
              <option>6+ People</option>
            </select>

            <button
              onClick={() => setPayment(true)}
              className="w-full bg-[#8B1E3F] text-white py-3 rounded-lg font-semibold hover:bg-[#6f1731] transition transform hover:scale-105"
            >
              Continue to Payment
            </button>

            <button
              onClick={onClose}
              className="mt-3 w-full text-gray-600 hover:text-black transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Payment
            </h2>

            <div className="space-y-3">
              <button className="w-full border p-3 rounded-lg hover:bg-gray-100 transition">
                Pay with UPI
              </button>

              <button className="w-full border p-3 rounded-lg hover:bg-gray-100 transition">
                Credit / Debit Card
              </button>

              <button className="w-full border p-3 rounded-lg hover:bg-gray-100 transition">
                Pay at Cafe
              </button>
            </div>

            <button
              onClick={onClose}
              className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Confirm Booking
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;