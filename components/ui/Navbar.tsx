"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = ["Solutions", "About", "Markets", "Insights", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-amber-500/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <circle cx="20" cy="20" r="8" fill="#f59e0b"/>
              {[0,45,90,135,180,225,270,315].map((deg, i) => (
                <line
                  key={i}
                  x1="20" y1="20"
                  x2={20 + 18 * Math.cos((deg * Math.PI) / 180)}
                  y2={20 + 18 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#f59e0b"
                  strokeWidth={i % 2 === 0 ? "2.5" : "1.5"}
                  strokeLinecap="round"
                  opacity={i % 2 === 0 ? 1 : 0.5}
                />
              ))}
            </svg>
          </div>
          <span
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-playfair)", color: "#f59e0b" }}
          >
            Finvia
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-slate-400 hover:text-amber-400 transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-amber-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">
            Sign In
          </a>
          <a
            href="#"
            className="text-sm font-semibold px-5 py-2.5 rounded-full bg-amber-500 text-slate-950 hover:bg-amber-400 transition-all duration-200 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            Get Started
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-slate-300 hover:text-amber-400"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-slate-950/95 backdrop-blur-md border-t border-amber-500/10"
          >
            <ul className="px-6 py-6 flex flex-col gap-5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="text-base text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="inline-block mt-2 px-6 py-3 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm"
                >
                  Get Started
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
