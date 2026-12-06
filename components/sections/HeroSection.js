"use client";
// @refresh reset

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";

// Supported slide types: "image" | "gif" | "video"
// To use HD video or GIFs, place your .mp4/.gif files in public/videos/ or public/gifs/
// and update the src & type below.
const heroSlides = [
  {
    src: "/images/campus/main-building-blue.jpg",
    alt: "Castle View Academy main campus building in Gargoti",
    type: "image",
    duration: 4500,
  },
  {
    src: "/videos/student-bus.gif",
    alt: "Castle View Academy student arriving on campus by school bus",
    type: "gif",
    duration: 3000,
  },
  {
    src: "/videos/students-walking.gif",
    alt: "Students in school uniform walking together on campus",
    type: "gif",
    duration: 3000,
  },
  {
    src: "/images/campus/main-building-terracotta.jpg",
    alt: "Castle View Academy landscaped courtyard and campus",
    type: "image",
    duration: 4500,
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.7], [0, -32]);

  useEffect(() => {
    const duration = heroSlides[currentSlide]?.duration ?? 4500;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, duration);
    return () => clearTimeout(timer);
  }, [currentSlide]);

  const activeSlide = heroSlides[currentSlide];

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[680px] flex flex-col justify-end overflow-hidden bg-navy-900 text-white"
    >
      {/* Full-Bleed Campus & Student Background with Scroll Parallax & Continuous Motion */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={`${activeSlide.src}-${currentSlide}`}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.0 }}
            animate={{
              opacity: 1,
              scale: shouldReduceMotion || activeSlide.type !== "image" ? 1 : 1.08,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.45, ease: "easeInOut" },
              scale: { duration: 4.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            {activeSlide.type === "video" ? (
              <video
                src={activeSlide.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover object-center"
              />
            ) : activeSlide.type === "gif" ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`${activeSlide.src}?play=${currentSlide}`}
                alt={activeSlide.alt}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <Image
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                priority={currentSlide === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Subtle Editorial Vignette for Crisp Typography Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/88 via-navy-900/32 to-navy-900/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 via-transparent to-transparent" />

      {/* Subtle Watermark Crest Accent on Bottom-Right */}
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 sm:w-96 sm:h-96 opacity-[0.07] rounded-full overflow-hidden">
        <Image
          src="/logo/castle-view-logo.jpg"
          alt=""
          fill
          sizes="384px"
          className="object-cover grayscale contrast-150"
        />
      </div>

      {/* Bottom-Aligned Cambridge-Style Editorial Content */}
      <motion.div
        style={shouldReduceMotion ? {} : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-12 sm:pb-16 w-full"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-gold-400 mb-3"
          >
            Established 1992 · Hanbarwadi, Gargoti
          </motion.p>

          {/* Word-by-Word Editorial Headline Reveal */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] font-normal leading-[1.06] tracking-tight text-white mb-5">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="inline-block mr-3 sm:mr-4"
            >
              Rooted.
            </motion.span>
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="relative inline-block mr-3 sm:mr-4"
            >
              <em className="italic font-normal text-gold-400">Inspired.</em>
              <motion.span
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 -bottom-1 w-full h-[2px] bg-gold-400/80 origin-left"
              />
            </motion.span>
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="inline-block"
            >
              Prepared.
            </motion.span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="text-base sm:text-xl lg:text-2xl text-white/95 font-light tracking-wide max-w-3xl mb-8"
          >
            Quality CBSE, SSC &amp; HSC education from Kindergarten to Class 12
            at Castle View Academy, Gargoti.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center px-10 py-3.5 text-sm font-semibold tracking-wider uppercase border border-white/85 text-white hover:bg-white hover:text-navy-900 transition-all"
              >
                Inquire
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold tracking-wider uppercase bg-gold-500/95 hover:bg-gold-400 text-navy-900 shadow-lg transition-all"
              >
                Explore Our School
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Centered Downward Scroll Chevron & Slide Dots */}
        <div className="mt-8 flex items-center justify-center relative">
          <a
            href="#introduction"
            aria-label="Scroll to introduction"
            className="text-white/80 hover:text-gold-400 transition-colors p-2"
          >
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-6 h-6 stroke-[1.5]" />
            </motion.div>
          </a>

          <div className="hidden sm:flex items-center gap-2 absolute right-0">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`View hero slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentSlide
                    ? "w-7 bg-gold-400"
                    : "w-2.5 bg-white/40 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
