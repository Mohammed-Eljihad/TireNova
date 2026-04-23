"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import TechnologySection from "@/components/TechnologySection";
import TestimonialMarquee from "@/components/TestimonialMarquee";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  return (
    <AnimatePresence>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-black min-h-screen"
      >
        <Navbar />
        <HeroSection />
        <ProductsSection />
        <TechnologySection />
        <TestimonialMarquee />
        <CTABanner />
        <Footer />
      </motion.main>
    </AnimatePresence>
  );
}
