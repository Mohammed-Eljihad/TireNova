"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Search } from "lucide-react";

const vehicleTypes = ["Sedan", "SUV", "Truck", "Sports Car", "Van", "Coupe"];
const seasons = ["Summer", "Winter", "All-Season"];
const sizes = [
  "195/65R15", "205/55R16", "215/60R16", "225/45R17",
  "235/40R18", "245/35R19", "255/35R20", "275/30R20",
];

export default function CTABanner() {
  const [vehicle, setVehicle] = useState("");
  const [size, setSize] = useState("");
  const [season, setSeason] = useState("");

  return (
    <section id="about" className="relative py-24 bg-[#030303] overflow-hidden">
      {/* Diagonal red split bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(120deg, rgba(220,38,38,0.07) 0%, transparent 45%)",
        }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Red diagonal stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #DC2626 30%, #DC2626 70%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Headline */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-[2px] bg-red-600" />
              <span className="text-red-500 text-xs font-mono-custom tracking-widest uppercase">
                Tire Finder
              </span>
            </div>
            <h2
              className="text-white leading-none mb-6"
              style={{
                fontFamily: "Bebas Neue, sans-serif",
                fontSize: "clamp(52px, 7vw, 88px)",
                letterSpacing: "3px",
                lineHeight: "0.95",
              }}
            >
              FIND YOUR <br />
              <span className="text-red-600" style={{ textShadow: "0 0 40px rgba(220,38,38,0.35)" }}>
                PERFECT
              </span>{" "}
              <br />
              TIRE
            </h2>
            <p className="text-white/50 text-base leading-relaxed max-w-sm">
              Tell us your vehicle and we&apos;ll match you with the ideal
              TireNova compound for your driving style and conditions.
            </p>

            {/* Mini stats */}
            <div className="flex gap-8 mt-10">
              {[
                { n: "200+", l: "Models" },
                { n: "15", l: "Countries" },
                { n: "10yr", l: "Warranty" },
              ].map((s) => (
                <div key={s.l}>
                  <div
                    className="text-red-500 text-2xl"
                    style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}
                  >
                    {s.n}
                  </div>
                  <div className="text-white/30 text-xs font-mono-custom tracking-widest">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Filter form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-2xl p-8"
          >
            <h3
              className="text-white text-2xl mb-6 tracking-widest"
              style={{ fontFamily: "Bebas Neue, sans-serif" }}
            >
              QUICK SEARCH
            </h3>

            <div className="space-y-4">
              {/* Vehicle type */}
              <div>
                <label className="text-white/40 text-xs font-mono-custom tracking-widest uppercase mb-2 block">
                  Vehicle Type
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full bg-black border border-[#2a2a2a] hover:border-red-600/40 focus:border-red-600 text-white/80 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Select vehicle type</option>
                  {vehicleTypes.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tire size */}
              <div>
                <label className="text-white/40 text-xs font-mono-custom tracking-widest uppercase mb-2 block">
                  Tire Size
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-black border border-[#2a2a2a] hover:border-red-600/40 focus:border-red-600 text-white/80 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Select tire size</option>
                  {sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Season */}
              <div>
                <label className="text-white/40 text-xs font-mono-custom tracking-widest uppercase mb-2 block">
                  Season
                </label>
                <div className="flex gap-3">
                  {seasons.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSeason(s)}
                      className={`flex-1 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                        season === s
                          ? "bg-red-600 border-red-600 text-white"
                          : "bg-transparent border-[#2a2a2a] text-white/50 hover:border-red-600/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search button */}
              <motion.button
                className="w-full mt-4 flex items-center justify-center gap-2.5 px-6 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-base tracking-wide transition-all duration-200"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(220,38,38,0.4)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                <Search size={18} />
                Find My Tires
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
