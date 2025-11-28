"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Aarav Menon", feedback: "SyncWave transformed our workflow! Productivity doubled." },
  { name: "Priya Sharma", feedback: "The automation tools are a lifesaver. We saved hours weekly." },
  { name: "Rahul Kumar", feedback: "Clean UI, fast performance, and powerful features!" },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 px-6 bg-gradient-to-r from-black to-gray-800 text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-12">What Users Say</h2>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="p-8 bg-gray-900/50 backdrop-blur-md border rounded-lg shadow"
          >
            <p className="mb-4">{`“${t.feedback}”`}</p>
            <h4 className="font-semibold">{t.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
