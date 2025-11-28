"use client";
import { motion } from "framer-motion";

const features = [
  { title: "Smart Automation", desc: "Automate repetitive tasks and save time." },
  { title: "Team Collaboration", desc: "Work seamlessly with your team in real-time." },
  { title: "Analytics Dashboard", desc: "Track your growth with detailed insights." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-gradient-to-r from-black to-gray-800 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {features.map((f, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="p-8 bg-gray-900/50 backdrop-blur-md shadow-lg rounded-lg"
          >
            <h3 className="text-2xl font-semibold mb-4">{f.title}</h3>
            <p>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
