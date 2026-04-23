"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  category: string;
  price: string;
  rating: number;
  tags: string[];
  accentColor?: string;
  index: number;
}

// Minimal tire SVG per card (unique tread per category)
function MiniTire({ category }: { category: string }) {
  const colors: Record<string, string> = {
    Sport: "#DC2626",
    "All-Season": "#DC2626",
    "Off-Road": "#DC2626",
    Winter: "#DC2626",
    Track: "#DC2626",
  };
  const c = colors[category] || "#DC2626";

  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <circle cx="100" cy="100" r="90" fill="#0a0a0a" />
      <circle cx="100" cy="100" r="90" stroke="#1a1a1a" strokeWidth="2" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const r1 = 70;
        const r2 = 88;
        return (
          <line
            key={i}
            x1={100 + r1 * Math.cos(angle)}
            y1={100 + r1 * Math.sin(angle)}
            x2={100 + r2 * Math.cos(angle)}
            y2={100 + r2 * Math.sin(angle)}
            stroke={i % 4 === 0 ? c : "#2a2a2a"}
            strokeWidth={i % 4 === 0 ? "3" : "1.5"}
          />
        );
      })}
      <circle cx="100" cy="100" r="70" fill="#111" />
      <circle cx="100" cy="100" r="60" fill="#0d0d0d" stroke="#222" />
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const ix = 100 + 18 * Math.cos(angle);
        const iy = 100 + 18 * Math.sin(angle);
        const ox = 100 + 52 * Math.cos(angle);
        const oy = 100 + 52 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={ix}
            y1={iy}
            x2={ox}
            y2={oy}
            stroke="#1e1e1e"
            strokeWidth="10"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="100" cy="100" r="18" fill="#0a0a0a" stroke={c} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="8" fill={c} />
    </svg>
  );
}

export default function ProductCard({
  name,
  category,
  price,
  rating,
  tags,
  index,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        scale: 1.03,
        boxShadow: "0 0 40px rgba(220,38,38,0.2), 0 20px 60px rgba(0,0,0,0.6)",
      }}
      whileTap={{ scale: 0.98 }}
      className="relative flex flex-col bg-[#0f0f0f] rounded-2xl overflow-hidden border border-[#1f1f1f] hover:border-red-600/40 transition-colors duration-300 cursor-pointer group"
    >
      {/* Red top accent border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 via-red-500 to-transparent" />

      {/* Category badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 bg-red-600/15 border border-red-600/30 text-red-400 text-xs font-mono-custom tracking-widest rounded-full">
          {category}
        </span>
      </div>

      {/* Tire image area */}
      <div className="relative h-52 bg-gradient-to-br from-[#111] to-black flex items-center justify-center p-8 overflow-hidden">
        {/* Subtle bg glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "radial-gradient(circle at 50% 60%, rgba(220,38,38,0.1) 0%, transparent 70%)" }}
        />
        <motion.div
          className="w-36 h-36"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <MiniTire category={category} />
        </motion.div>
      </div>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Name */}
        <h3
          className="text-white text-2xl mb-1 tracking-wide"
          style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}
        >
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(rating) ? "text-red-500" : "text-white/20"}
              fill={i < Math.floor(rating) ? "#DC2626" : "none"}
            />
          ))}
          <span className="text-white/40 text-xs ml-1 font-mono-custom">
            {rating.toFixed(1)}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/50 text-xs rounded-md font-mono-custom"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/08">
          <div>
            <div className="text-white/40 text-xs font-mono-custom tracking-wider mb-0.5">
              FROM
            </div>
            <div
              className="text-white text-2xl"
              style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "1px" }}
            >
              {price}
            </div>
          </div>
          <motion.button
            className="flex items-center gap-2 px-4 py-2.5 bg-red-600/10 hover:bg-red-600 border border-red-600/30 hover:border-red-600 text-red-400 hover:text-white text-sm font-semibold rounded-xl transition-all duration-200 tracking-wide"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View
            <ArrowRight size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
