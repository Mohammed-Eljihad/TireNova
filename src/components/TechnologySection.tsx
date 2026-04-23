"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TechFeatureCard from "./TechFeatureCard";

// SVG icons for each feature
const features = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Nano-Grip Tech",
    description:
      "Microscopic silica compounds bond with road surfaces at a molecular level, delivering unprecedented grip in wet and dry conditions.",
    detail: "↑ 34% Grip improvement vs standard compounds",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "HeatCore Compound",
    description:
      "Thermally adaptive rubber compound manages heat buildup during high-speed driving, maintaining structural integrity at extreme temperatures.",
    detail: "↑ Stable up to 220°C operating temperature",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v6M6.3 4.3l4.2 4.2M2 12h6M4.3 17.7l4.2-4.2" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.7 6.3l-4.2 4.2M22 12h-6M17.7 17.7l-4.2-4.2M12 22v-6" />
      </svg>
    ),
    title: "AquaChannel Tread",
    description:
      "Precision-engineered drainage channels evacuate water 60% faster than conventional treads, eliminating aquaplaning risk.",
    detail: "↑ 3.2L water displaced per second at 100km/h",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: "DuraSeal Layer",
    description:
      "Self-sealing polymer inner layer automatically seals punctures up to 6mm in diameter without loss of pressure or handling.",
    detail: "↑ Self-heals punctures up to 6mm instantly",
  },
];

// Animated tire cross-section SVG diagram
function TireDiagram() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const layers = [
    { label: "Tread Compound", r: 160, color: "#DC2626", delay: 0 },
    { label: "AquaChannel Belt", r: 135, color: "#991b1b", delay: 0.15 },
    { label: "Steel Belt", r: 115, color: "#7f1d1d", delay: 0.3 },
    { label: "HeatCore Layer", r: 95, color: "#DC2626", delay: 0.45 },
    { label: "DuraSeal Inner", r: 75, color: "#991b1b", delay: 0.6 },
  ];

  return (
    <div className="relative flex flex-col items-center">
      <svg
        ref={ref}
        viewBox="0 0 380 360"
        fill="none"
        className="w-full max-w-[380px]"
      >
        {layers.map((layer, i) => (
          <motion.g key={layer.label}>
            <motion.circle
              cx="190"
              cy="180"
              r={layer.r}
              stroke={layer.color}
              strokeWidth={i === 0 ? "22" : "18"}
              fill="none"
              opacity={0.15 + i * 0.07}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                inView
                  ? { pathLength: 1, opacity: 0.15 + i * 0.07 }
                  : {}
              }
              transition={{ duration: 1.2, delay: layer.delay, ease: "easeOut" }}
            />
            <motion.circle
              cx="190"
              cy="180"
              r={layer.r}
              stroke={layer.color}
              strokeWidth="1.5"
              fill="none"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: layer.delay + 0.8 }}
            />
            {/* Label line + text on right side */}
            <motion.line
              x1={190 + layer.r}
              y1="180"
              x2={190 + layer.r + 20}
              y2={180 - 20 - i * 14}
              stroke={layer.color}
              strokeWidth="1"
              opacity="0.7"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.7 } : {}}
              transition={{ duration: 0.3, delay: layer.delay + 1 }}
            />
            <motion.text
              x={190 + layer.r + 24}
              y={180 - 20 - i * 14 + 4}
              fill={layer.color}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="1"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: layer.delay + 1.1 }}
            >
              {layer.label}
            </motion.text>
          </motion.g>
        ))}

        {/* Center hub */}
        <motion.circle
          cx="190"
          cy="180"
          r="38"
          fill="#0a0a0a"
          stroke="#DC2626"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.0 }}
        />
        <motion.circle
          cx="190"
          cy="180"
          r="14"
          fill="#DC2626"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 1.2 }}
        />
        <motion.text
          x="190"
          y="185"
          textAnchor="middle"
          fill="white"
          fontSize="8"
          fontFamily="Bebas Neue, sans-serif"
          letterSpacing="2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          TN
        </motion.text>
      </svg>

      <p className="text-white/30 text-xs font-mono-custom tracking-widest mt-4 text-center">
        CROSS-SECTION TECHNOLOGY LAYERS
      </p>
    </div>
  );
}

export default function TechnologySection() {
  return (
    <section
      id="technology"
      className="relative py-28 bg-[#030303] overflow-hidden"
    >
      {/* Top red diagonal line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />

      {/* Diagonal bg accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(220,38,38,0.04) 0%, transparent 50%, rgba(220,38,38,0.03) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-red-600" />
            <span className="text-red-500 text-xs font-mono-custom tracking-widest uppercase">
              Innovation
            </span>
          </div>
          <h2
            className="text-white leading-none"
            style={{
              fontFamily: "Bebas Neue, sans-serif",
              fontSize: "clamp(48px, 7vw, 80px)",
              letterSpacing: "3px",
            }}
          >
            BUILT ON{" "}
            <span className="text-red-600" style={{ textShadow: "0 0 40px rgba(220,38,38,0.3)" }}>
              SCIENCE
            </span>
          </h2>
        </motion.div>

        {/* Two-column: diagram + features */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* SVG diagram */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <TireDiagram />
          </motion.div>

          {/* Feature cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <TechFeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
