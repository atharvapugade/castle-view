"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { schoolConfig } from "@/config/school";

export default function InteractiveExamsSwitcher() {
  const [activeSlug, setActiveSlug] = useState(schoolConfig.competitiveExams[0].slug);
  const activeExam =
    schoolConfig.competitiveExams.find((e) => e.slug === activeSlug) ||
    schoolConfig.competitiveExams[0];

  return (
    <div className="space-y-8">
      {/* Animated Tab Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {schoolConfig.competitiveExams.map((exam) => {
          const isActive = exam.slug === activeSlug;
          return (
            <button
              key={exam.slug}
              type="button"
              onClick={() => setActiveSlug(exam.slug)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                isActive ? "text-navy-900" : "text-ivory/80 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeExamPill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gold-400 shadow-md"
                />
              )}
              <span className="relative z-10">{exam.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeExam.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="bg-navy-800/90 border border-gold-500/30 rounded-3xl p-7 sm:p-10 shadow-2xl max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
                {activeExam.category}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {activeExam.title}
              </h3>
              <p className="text-ivory/85 text-sm sm:text-base leading-relaxed">
                {activeExam.description}
              </p>
              <div className="flex items-start gap-2.5 text-sm text-gold-400/95 pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{activeExam.approach}</span>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href={`/competitive-exams/${activeExam.slug}`}
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg transition-all"
              >
                Explore {activeExam.shortTitle}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
