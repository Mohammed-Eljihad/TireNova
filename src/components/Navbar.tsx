"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useScrolled } from "@/hooks/useScrolled";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const scrolled = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.div
        layout
        className="fixed z-50 left-0 right-0"
        style={{
          top: scrolled ? "0px" : "0px",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <motion.nav
          layout
          animate={
            scrolled
              ? {
                  marginTop: "24px",
                  marginLeft: "auto",
                  marginRight: "auto",
                  maxWidth: "960px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(0,0,0,0.72)",
                  borderColor: "rgba(255,255,255,0.08)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
                  backdropFilter: "blur(24px)",
                  paddingLeft: "28px",
                  paddingRight: "28px",
                }
              : {
                  marginTop: "0px",
                  marginLeft: "0px",
                  marginRight: "0px",
                  maxWidth: "100%",
                  borderRadius: "0px",
                  backgroundColor: "rgba(0,0,0,0)",
                  borderColor: "rgba(255,255,255,0)",
                  boxShadow: "0 0 0 rgba(0,0,0,0)",
                  backdropFilter: "blur(0px)",
                  paddingLeft: "32px",
                  paddingRight: "32px",
                }
          }
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            border: "1px solid",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "68px",
          }}
        >
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2 shrink-0"
            whileHover={{ scale: 1.02 }}
          >
            {/* SVG Logo mark */}
            <div className="relative w-9 h-9">
              <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  stroke="#DC2626"
                  strokeWidth="2.5"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="7"
                  stroke="#DC2626"
                  strokeWidth="2"
                />
                <circle cx="18" cy="18" r="2.5" fill="#DC2626" />
                {[0, 60, 120, 180, 240, 300].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 18 + 9 * Math.cos(rad);
                  const y1 = 18 + 9 * Math.sin(rad);
                  const x2 = 18 + 15 * Math.cos(rad);
                  const y2 = 18 + 15 * Math.sin(rad);
                  return (
                    <line
                      key={angle}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#DC2626"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  );
                })}
              </svg>
            </div>
            <span
              className="text-white text-2xl tracking-widest"
              style={{ fontFamily: "Bebas Neue, sans-serif" }}
            >
              TireNova
            </span>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 relative group"
                whileHover={{ y: -1 }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-600 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="#products"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg tracking-wide transition-colors duration-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Shop Now
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.nav>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[100px] left-4 right-4 z-40 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-white text-lg font-medium py-2 border-b border-white/05 last:border-none"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#products"
              className="mt-2 px-5 py-3 bg-red-600 text-white text-center font-semibold rounded-xl"
              onClick={() => setMobileOpen(false)}
            >
              Shop Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
