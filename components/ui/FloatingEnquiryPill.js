"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";

export default function FloatingEnquiryPill() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-40"
        >
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2.5 bg-navy-900 hover:bg-navy-800 text-white border border-gold-500/60 shadow-2xl px-5 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all hover:scale-[1.03]"
          >
            <GraduationCap className="w-4 h-4 text-gold-400" />
            <span>Admissions Enquiry</span>
            <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
