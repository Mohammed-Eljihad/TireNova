"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Marcus T.",
    role: "Track Day Driver",
    rating: 5,
    text: "Circuit Zero R changed my lap times. Unreal grip at the limit.",
    initials: "MT",
  },
  {
    name: "Sarah K.",
    role: "Daily Commuter",
    rating: 5,
    text: "AllGrip Pro handles everything — rain, highway, city. Flawless.",
    initials: "SK",
  },
  {
    name: "Dmitri V.",
    role: "Rally Enthusiast",
    rating: 5,
    text: "TerraForce X survives conditions that would destroy any other tire.",
    initials: "DV",
  },
  {
    name: "Ana R.",
    role: "Performance Driver",
    rating: 5,
    text: "NovaBlade RS in the wet is astonishing. I trust it completely.",
    initials: "AR",
  },
  {
    name: "James H.",
    role: "Fleet Manager",
    rating: 4,
    text: "80,000km and my fleet's AllGrip Pros still look like new.",
    initials: "JH",
  },
  {
    name: "Priya M.",
    role: "Snow Region Driver",
    rating: 5,
    text: "ArcticEdge W is the only winter tire I'll ever buy. Period.",
    initials: "PM",
  },
  {
    name: "Leo C.",
    role: "Supercar Owner",
    rating: 5,
    text: "Finally a tire that matches the performance of my car.",
    initials: "LC",
  },
  {
    name: "Fatima Z.",
    role: "Track Instructor",
    rating: 5,
    text: "I recommend TireNova to all my students. Consistency is unmatched.",
    initials: "FZ",
  },
];

// Duplicate for seamless loop
const doubled = [...testimonials, ...testimonials];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M6 1l1.2 3.6H11L8.2 6.8l1 3.4L6 8.2l-3.2 2 1-3.4L1 4.6h3.8L6 1z"
            fill={i < count ? "#DC2626" : "#333"}
          />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[0];
}) {
  return (
    <div className="flex-shrink-0 w-72 bg-[#0d0d0d] border border-[#1f1f1f] rounded-2xl px-6 py-5 flex flex-col gap-3 mx-3">
      <StarRating count={item.rating} />
      <p className="text-white/70 text-sm leading-relaxed">
        &ldquo;{item.text}&rdquo;
      </p>
      <div className="flex items-center gap-3 mt-1">
        <div className="w-9 h-9 rounded-full bg-red-600/20 border border-red-600/30 flex items-center justify-center text-red-400 text-xs font-bold">
          {item.initials}
        </div>
        <div>
          <div className="text-white text-sm font-semibold">{item.name}</div>
          <div className="text-white/35 text-xs font-mono-custom tracking-wide">
            {item.role}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialMarquee() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      {/* Top red line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(220,38,38,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 lg:px-12 mb-14"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-[2px] bg-red-600" />
          <span className="text-red-500 text-xs font-mono-custom tracking-widest uppercase">
            Testimonials
          </span>
        </div>
        <h2
          className="text-white"
          style={{
            fontFamily: "Bebas Neue, sans-serif",
            fontSize: "clamp(40px, 6vw, 68px)",
            letterSpacing: "3px",
          }}
        >
          DRIVERS DON&apos;T LIE
        </h2>
      </motion.div>

      {/* Marquee track — first row */}
      <div className="relative overflow-hidden mb-4">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #000 0%, transparent 100%)" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(-90deg, #000 0%, transparent 100%)" }}
        />
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((item, i) => (
            <TestimonialCard key={i} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Marquee track — second row (reverse) */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #000 0%, transparent 100%)" }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(-90deg, #000 0%, transparent 100%)" }}
        />
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((item, i) => (
            <TestimonialCard key={i} item={testimonials[i % testimonials.length]} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
