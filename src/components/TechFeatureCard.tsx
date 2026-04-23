"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TechFeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  detail: string;
  index: number;
}

export default function TechFeatureCard({
  icon,
  title,
  description,
  detail,
  index,
}: TechFeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      whileHover={{
        scale: 1.03,
        boxShadow:
          "0 0 35px rgba(220,38,38,0.15), 0 0 0 1px rgba(220,38,38,0.3)",
      }}
      className="relative bg-[#0d0d0d] border border-[#1f1f1f] rounded-2xl p-7 overflow-hidden group transition-all duration-300 hover:border-red-600/30"
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at top right, rgba(220,38,38,0.15), transparent 70%)",
        }}
      />

      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-red-600/15 border border-red-600/25 flex items-center justify-center mb-5 text-red-500 group-hover:bg-red-600/20 transition-colors duration-300">
        {icon}
      </div>

      {/* Title */}
      <h3
        className="text-white text-2xl mb-2 tracking-wide"
        style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed mb-4">{description}</p>

      {/* Detail stat */}
      <div className="pt-4 border-t border-white/08">
        <span className="text-red-500 font-mono-custom text-xs tracking-widest">
          {detail}
        </span>
      </div>
    </motion.div>
  );
}
