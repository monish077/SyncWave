"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="py-20 px-6 bg-gradient-to-r from-black to-gray-800 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
      <div className="max-w-2xl mx-auto">
        <form className="flex flex-col gap-6 bg-gray-900/50 backdrop-blur-md p-8 rounded-lg shadow-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded border border-gray-700 w-full bg-transparent text-white placeholder-gray-300"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="p-4 rounded border border-gray-700 w-full bg-transparent text-white placeholder-gray-300"
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="p-4 rounded border border-gray-700 w-full bg-transparent text-white placeholder-gray-300"
          ></textarea>
          <button className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:scale-105 transition">
            Send Message
          </button>
        </form>
      </div>
    </motion.section>
  );
}
