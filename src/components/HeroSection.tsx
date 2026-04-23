"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function CountUp({
  end,
  suffix,
}: {
  end: number;
  suffix: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = end / 60;
          const interval = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(interval);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// SVG Tire component
function TireSVG() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-2xl"
    >
      {/* Outer tire */}
      <circle cx="200" cy="200" r="185" fill="#111111" />
      <circle
        cx="200"
        cy="200"
        r="185"
        stroke="#222222"
        strokeWidth="2"
        fill="none"
      />

      {/* Tread pattern - outer ring */}
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i / 36) * Math.PI * 2;
        const innerR = 155;
        const outerR = 183;
        const x1 = 200 + innerR * Math.cos(angle);
        const y1 = 200 + innerR * Math.sin(angle);
        const x2 = 200 + outerR * Math.cos(angle);
        const y2 = 200 + outerR * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 3 === 0 ? "#DC2626" : "#333333"}
            strokeWidth={i % 3 === 0 ? "3" : "1.5"}
          />
        );
      })}

      {/* Tread circles */}
      <circle
        cx="200"
        cy="200"
        r="155"
        stroke="#1a1a1a"
        strokeWidth="1"
        fill="#0d0d0d"
      />
      <circle
        cx="200"
        cy="200"
        r="142"
        stroke="#222"
        strokeWidth="8"
        fill="none"
        strokeDasharray="6 4"
      />

      {/* Rim */}
      <circle cx="200" cy="200" r="128" fill="#141414" />
      <circle
        cx="200"
        cy="200"
        r="128"
        stroke="#2a2a2a"
        strokeWidth="2"
        fill="none"
      />

      {/* Rim spokes */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const innerR = 35;
        const outerR = 118;
        const w = 14;
        const angleOffset = Math.atan2(w / 2, outerR);

        const x1a =
          200 + innerR * Math.cos(angle - angleOffset / 2);
        const y1a =
          200 + innerR * Math.sin(angle - angleOffset / 2);
        const x1b =
          200 + innerR * Math.cos(angle + angleOffset / 2);
        const y1b =
          200 + innerR * Math.sin(angle + angleOffset / 2);
        const x2a =
          200 + outerR * Math.cos(angle - angleOffset / 3);
        const y2a =
          200 + outerR * Math.sin(angle - angleOffset / 3);
        const x2b =
          200 + outerR * Math.cos(angle + angleOffset / 3);
        const y2b =
          200 + outerR * Math.sin(angle + angleOffset / 3);

        return (
          <polygon
            key={i}
            points={`${x1a},${y1a} ${x1b},${y1b} ${x2b},${y2b} ${x2a},${y2a}`}
            fill="#1e1e1e"
            stroke="#DC2626"
            strokeWidth="0.8"
          />
        );
      })}

      {/* Center hub */}
      <circle cx="200" cy="200" r="36" fill="#0a0a0a" />
      <circle
        cx="200"
        cy="200"
        r="36"
        stroke="#DC2626"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="200" cy="200" r="20" fill="#111" />
      <circle
        cx="200"
        cy="200"
        r="20"
        stroke="#333"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="200" cy="200" r="8" fill="#DC2626" />

      {/* Red accent ring */}
      <circle
        cx="200"
        cy="200"
        r="105"
        stroke="#DC2626"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="3 10"
        opacity="0.6"
      />
    </svg>
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden"
    >
      {/* Background layers */}
      {/* Base black */}
      <div className="absolute inset-0 bg-black" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Red diagonal glow from bottom-left */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 15% 90%, rgba(220,38,38,0.28) 0%, rgba(220,38,38,0.08) 40%, transparent 70%)",
        }}
      />
      {/* Right side subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 85% 20%, rgba(220,38,38,0.1) 0%, transparent 60%)",
        }}
      />

      {/* Parallax content wrapper */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">
          {/* LEFT: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-8">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-red-600/30 bg-red-600/10 text-red-400 text-sm font-medium tracking-wider">
                <span
                  className="w-2 h-2 rounded-full bg-red-500"
                  style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }}
                />
                New 2025 Collection
              </span>
            </motion.div>

            {/* H1 */}
            <motion.div variants={itemVariants}>
              <h1
                className="leading-none tracking-widest mb-4"
                style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(72px, 10vw, 120px)" }}
              >
                <span className="text-white block">BUILT FOR</span>
                <span
                  className="text-red-600 block italic"
                  style={{ textShadow: "0 0 60px rgba(220,38,38,0.4)" }}
                >
                  SPEED.
                </span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-white/60 text-lg leading-relaxed mb-10 max-w-md"
            >
              Premium tires engineered for drivers who refuse to compromise.
              Performance, grip, and durability — redefined.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mb-14"
            >
              <motion.a
                href="#products"
                className="inline-flex items-center gap-2 px-7 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-base tracking-wide transition-all duration-200"
                whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(220,38,38,0.45)" }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Collection
                <ArrowRight size={18} />
              </motion.a>
              <motion.button
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/20 hover:border-white/50 text-white font-semibold rounded-xl text-base tracking-wide transition-all duration-200 hover:bg-white/5"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center">
                  <Play size={12} fill="white" />
                </div>
                Watch Film
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-8 pt-8 border-t border-white/10"
            >
              {[
                { value: 200, suffix: "+", label: "Tire Models" },
                { value: 15, suffix: "", label: "Countries" },
                { value: 98, suffix: "%", label: "Grip Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-white text-3xl font-bold mb-1"
                    style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}
                  >
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/40 text-xs tracking-widest uppercase font-mono-custom">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT: Tire showcase */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            {/* Glow behind tire */}
            <motion.div
              className="absolute rounded-full pointer-events-none"
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: "80%",
                height: "80%",
                background:
                  "radial-gradient(circle, rgba(220,38,38,0.35) 0%, transparent 70%)",
              }}
            />

            {/* Tire with float + spin */}
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[420px] lg:max-w-[500px] aspect-square"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="w-full h-full"
              >
                <TireSVG />
              </motion.div>

              {/* Floating spec badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute top-[10%] -left-4 lg:-left-10 bg-black/80 border border-red-600/30 backdrop-blur-sm rounded-xl px-4 py-3"
              >
                <div className="text-red-500 text-xs font-mono-custom tracking-widest mb-0.5">
                  SPEED RATING
                </div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}>
                  V • 240 KM/H
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
                className="absolute bottom-[15%] -right-4 lg:-right-8 bg-black/80 border border-red-600/30 backdrop-blur-sm rounded-xl px-4 py-3"
              >
                <div className="text-red-500 text-xs font-mono-custom tracking-widest mb-0.5">
                  WET GRIP
                </div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}>
                  A+ CLASS
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8, duration: 0.5 }}
                className="absolute bottom-[45%] -right-4 lg:-right-10 bg-black/80 border border-red-600/30 backdrop-blur-sm rounded-xl px-4 py-3"
              >
                <div className="text-red-500 text-xs font-mono-custom tracking-widest mb-0.5">
                  MILEAGE
                </div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}>
                  80,000 KM
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="text-white/30 text-xs tracking-widest uppercase font-mono-custom">
          Scroll
        </div>
        <div className="w-px h-10 bg-gradient-to-b from-red-600 to-transparent" />
      </motion.div>
    </section>
  );
}
