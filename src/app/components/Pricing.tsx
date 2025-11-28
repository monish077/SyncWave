"use client";
import React from "react";

const plans = [
  {
    title: "Starter",
    price: "₹0",
    features: ["Basic Tools", "1 Team Member", "Email Support"]
  },
  {
    title: "Pro",
    price: "₹499/mo",
    features: ["Automation", "5 Team Members", "Priority Support"]
  },
  {
    title: "Enterprise",
    price: "₹1499/mo",
    features: ["Unlimited Tools", "Unlimited Members", "Dedicated Support"]
  },
];

export default function Pricing() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-black to-gray-800 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Pricing</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {plans.map((p, i) => (
          <div
            key={i}
            className="p-8 bg-gray-900/50 backdrop-blur-md rounded-lg shadow text-center"
          >
            <h3 className="text-2xl font-semibold mb-4">{p.title}</h3>
            <p className="text-4xl font-bold mb-6">{p.price}</p>

            <ul className="mb-6 space-y-2">
              {p.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
