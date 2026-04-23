"use client";

import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube, Facebook, ArrowRight } from "lucide-react";

const footerLinks = {
  Products: ["Sport Tires", "All-Season", "Off-Road", "Winter", "Track"],
  Company: ["About Us", "Technology", "Careers", "Press", "Contact"],
  Support: ["Find a Dealer", "Warranty", "Installation", "FAQ", "Returns"],
};

const socials = [
  { icon: <Instagram size={18} />, label: "Instagram" },
  { icon: <Twitter size={18} />, label: "Twitter" },
  { icon: <Youtube size={18} />, label: "YouTube" },
  { icon: <Facebook size={18} />, label: "Facebook" },
];

function TireLogoSVG() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
      <circle cx="18" cy="18" r="16" stroke="#DC2626" strokeWidth="2.5" />
      <circle cx="18" cy="18" r="7" stroke="#DC2626" strokeWidth="2" />
      <circle cx="18" cy="18" r="2.5" fill="#DC2626" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 18 + 9 * Math.cos(rad);
        const y1 = 18 + 9 * Math.sin(rad);
        const x2 = 18 + 15 * Math.cos(rad);
        const y2 = 18 + 15 * Math.sin(rad);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        );
      })}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#080808] overflow-hidden">
      {/* Top red border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />

      {/* Tread texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 2px, transparent 2px, transparent 18px)",
          opacity: 0.5,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Newsletter bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 border-b border-[#1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <h3
              className="text-white text-2xl tracking-widest mb-1"
              style={{ fontFamily: "Bebas Neue, sans-serif" }}
            >
              STAY IN THE FAST LANE
            </h3>
            <p className="text-white/40 text-sm">
              New launches, deals, and tech drops — straight to your inbox.
            </p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-64 bg-black border border-[#2a2a2a] focus:border-red-600 text-white placeholder-white/20 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200"
            />
            <motion.button
              className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 md:col-span-1 lg:col-span-2"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <TireLogoSVG />
              <span
                className="text-white text-2xl tracking-widest"
                style={{ fontFamily: "Bebas Neue, sans-serif" }}
              >
                TireNova
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Where grip meets power. Premium automotive tires engineered for
              the relentless pursuit of performance.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/05 border border-white/10 hover:border-red-600/40 hover:bg-red-600/10 text-white/50 hover:text-red-400 flex items-center justify-center transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links], si) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: si * 0.08 }}
            >
              <h4
                className="text-white text-sm tracking-widest mb-5"
                style={{ fontFamily: "Bebas Neue, sans-serif", letterSpacing: "2px" }}
              >
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-white/80 text-sm transition-colors duration-200 hover:pl-1 inline-block transition-all"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-[#141414] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-mono-custom tracking-wider">
            © 2025 TireNova. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/25 hover:text-white/50 text-xs font-mono-custom transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
