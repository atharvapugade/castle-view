"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigationLinks } from "@/config/navigation";
import { schoolConfig } from "@/config/school";

const leftLinks = [
  { label: "About Us", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Academic Overview", href: "/academics" },
      { label: "Kindergarten", href: "/academics#kindergarten" },
      { label: "Primary Education", href: "/academics#primary" },
      { label: "Secondary Education", href: "/academics#secondary" },
      { label: "Higher Secondary (11–12)", href: "/academics#higher-secondary" },
    ],
  },
  {
    label: "Competitive Exams",
    href: "/competitive-exams",
    children: [
      { label: "All Programs", href: "/competitive-exams" },
      { label: "JEE Preparation", href: "/competitive-exams/jee" },
      { label: "NEET Preparation", href: "/competitive-exams/neet" },
      { label: "NDA Preparation", href: "/competitive-exams/nda" },
      { label: "MHT-CET Preparation", href: "/competitive-exams/mht-cet" },
      { label: "Latur Pattern", href: "/competitive-exams/latur-pattern" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
];

const rightLinks = [
  { label: "Campus", href: "/campus" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const solidNav = scrolled || !isHome;

  const navBg = solidNav
    ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-navy-900/10 text-navy-900"
    : "bg-gradient-to-b from-navy-900/80 via-navy-900/40 to-transparent text-white";

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Desktop 3-Column Symmetrical Cambridge-Style Header */}
        <div
          className={`hidden xl:grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300 ${
            solidNav
              ? "h-20"
              : "h-24 border-b border-white/25"
          }`}
        >
          {/* Left Navigation */}
          <nav className="flex items-center gap-6 justify-start" aria-label="Primary Left Navigation">
            {leftLinks.map((item) => {
              const isActive = pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                        isActive ? "text-gold-400 font-semibold" : "hover:text-gold-400"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-75 shrink-0" />
                    </Link>

                    <AnimatePresence>
                      {openDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full pt-2 w-60 z-50"
                        >
                          <div className="bg-white text-navy-900 rounded-xl shadow-xl border border-navy-900/10 py-2 overflow-hidden">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="block px-4 py-2.5 text-sm whitespace-nowrap hover:bg-ivory hover:text-gold-600 transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`py-2 text-[14px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                    isActive ? "text-gold-400 font-semibold" : "hover:text-gold-400"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Centered Crest Logo */}
          <Link
            href="/"
            className="flex flex-col items-center justify-center px-6 group relative z-20"
            aria-label="Castle View Academy Home"
          >
            <div
              className={`relative rounded-full overflow-hidden ring-[3px] ring-gold-500 shadow-2xl bg-white transition-all duration-300 ${
                solidNav ? "w-14 h-14" : "w-36 h-36 translate-y-8"
              }`}
            >
              <Image
                src={schoolConfig.logo.src}
                alt={schoolConfig.logo.alt}
                fill
                sizes="144px"
                className="object-cover"
                priority
              />
            </div>
          </Link>

          {/* Right Navigation + Outline CTA */}
          <div className="flex items-center gap-6 justify-end">
            <nav className="flex items-center gap-6" aria-label="Primary Right Navigation">
              {rightLinks.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`py-2 text-[14px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                      isActive ? "text-gold-400 font-semibold" : "hover:text-gold-400"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/admissions"
              className={`px-5 py-2.5 text-[13px] font-semibold tracking-wide whitespace-nowrap transition-all border ${
                solidNav
                  ? "border-navy-900 bg-navy-900 text-white hover:bg-gold-500 hover:border-gold-500 hover:text-navy-900"
                  : "border-white/75 text-white hover:bg-white hover:text-navy-900"
              }`}
            >
              Admissions Enquiry
            </Link>
          </div>
        </div>

        {/* Mobile & Tablet Header */}
        <div className="xl:hidden flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-gold-500 bg-white">
              <Image
                src={schoolConfig.logo.src}
                alt={schoolConfig.logo.alt}
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-base font-bold">
                {schoolConfig.name}
              </span>
              <span
                className={`block text-[10px] font-semibold tracking-widest uppercase ${
                  solidNav ? "text-gold-600" : "text-gold-400"
                }`}
              >
                Est. {schoolConfig.established} · Gargoti
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg hover:bg-black/10 transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white text-navy-900 border-t border-navy-900/10 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
              {navigationLinks.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2.5 text-base font-medium rounded-lg hover:bg-ivory hover:text-gold-600"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-5 space-y-1 border-l-2 border-gold-400/50 ml-3 my-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-3 py-1.5 text-sm text-navy-700 hover:text-gold-600"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <Link
                  href="/admissions"
                  className="flex items-center justify-center w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold py-3 rounded-lg"
                >
                  Admissions Enquiry
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
