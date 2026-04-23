"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ProductCard from "./ProductCard";

const categories = ["All", "Sport", "All-Season", "Off-Road", "Winter", "Track"];

const products = [
  {
    name: "NovaBlade RS",
    category: "Sport",
    price: "$189",
    rating: 4.9,
    tags: ["245/40R18", "V-Speed", "Summer"],
  },
  {
    name: "AllGrip Pro",
    category: "All-Season",
    price: "$149",
    rating: 4.7,
    tags: ["225/55R17", "H-Speed", "All-Weather"],
  },
  {
    name: "TerraForce X",
    category: "Off-Road",
    price: "$219",
    rating: 4.8,
    tags: ["265/70R17", "S-Speed", "MT"],
  },
  {
    name: "ArcticEdge W",
    category: "Winter",
    price: "$169",
    rating: 4.6,
    tags: ["205/55R16", "T-Speed", "Studless"],
  },
  {
    name: "Circuit Zero R",
    category: "Track",
    price: "$349",
    rating: 5.0,
    tags: ["295/30R20", "ZR", "Slick"],
  },
  {
    name: "StormShield AS",
    category: "All-Season",
    price: "$139",
    rating: 4.5,
    tags: ["215/60R16", "H-Speed", "3PMSF"],
  },
];

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="relative py-28 bg-black overflow-hidden">
      {/* Subtle top divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(220,38,38,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-red-600" />
            <span className="text-red-500 text-xs font-mono-custom tracking-widest uppercase">
              Our Lineup
            </span>
          </div>
          <h2
            className="text-white leading-none mb-4"
            style={{
              fontFamily: "Bebas Neue, sans-serif",
              fontSize: "clamp(48px, 7vw, 80px)",
              letterSpacing: "3px",
            }}
          >
            OUR TIRE LINEUP
          </h2>
          <p className="text-white/50 text-lg max-w-xl">
            Every TireNova tire is engineered with precision — from track-day
            slicks to all-season touring. Find your match.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20"
                  : "bg-transparent border-white/15 text-white/50 hover:border-white/30 hover:text-white/80"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Product grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.name} {...product} index={i} />
          ))}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <motion.button
            className="px-10 py-4 border border-red-600/40 hover:border-red-600 text-white font-semibold rounded-xl tracking-wide transition-all duration-200 hover:bg-red-600/10"
            whileHover={{ scale: 1.03, boxShadow: "0 0 25px rgba(220,38,38,0.2)" }}
            whileTap={{ scale: 0.97 }}
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
