"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center py-32 px-6 bg-gradient-to-r from-black to-gray-800 text-white"
    >
      <h1 className="text-5xl font-bold mb-6">Build Faster. Launch Smarter. Grow Bigger.</h1>
      <p className="text-lg max-w-2xl mx-auto mb-8">
        SyncWave helps you manage tasks, collaborate with your team, and scale your workflow with ease.
      </p>

      <div className="flex justify-center gap-4">
        <a
          href="#features"
          className="bg-white text-black px-6 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition"
        >
          Get Started
        </a>
        <a
          href="#contact"
          className="border border-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          Learn More
        </a>
      </div>
    </motion.section>
  );
}
