"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020617 0%, #0c1225 50%, #020617 100%)" }}
    >
      {/* Large decorative text */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-black opacity-[0.025] select-none pointer-events-none leading-none"
        style={{ fontFamily: "var(--font-playfair)", color: "#f59e0b" }}
        aria-hidden
      >
        F
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
              Our Story
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Finance should feel like{" "}
              <span className="italic text-amber-400">sunlight</span> —<br />
              warm, clear, and powerful.
            </h2>
            <p className="text-slate-400 leading-relaxed mb-5 text-base">
              Finvia was founded on a simple belief: that financial clarity shouldn't be reserved for the wealthy few. We built our platform from the ground up to bring transparency, intelligence, and warmth to every financial decision you make.
            </p>
            <p className="text-slate-400 leading-relaxed text-base">
              Our name merges <span className="text-amber-400 font-medium">Finance</span> and <span className="text-amber-400 font-medium">Via</span> — the path forward. We are your guided route through markets, uncertainty, and opportunity.
            </p>

            <div className="mt-10 flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-black text-amber-400" style={{ fontFamily: "var(--font-playfair)" }}>2018</div>
                <div className="text-xs text-slate-500 mt-1">Founded</div>
              </div>
              <div className="w-px h-12 bg-slate-800" />
              <div className="text-center">
                <div className="text-3xl font-black text-amber-400" style={{ fontFamily: "var(--font-playfair)" }}>40+</div>
                <div className="text-xs text-slate-500 mt-1">Countries</div>
              </div>
              <div className="w-px h-12 bg-slate-800" />
              <div className="text-center">
                <div className="text-3xl font-black text-amber-400" style={{ fontFamily: "var(--font-playfair)" }}>99.9%</div>
                <div className="text-xs text-slate-500 mt-1">Uptime SLA</div>
              </div>
            </div>
          </motion.div>

          {/* Right — decorative visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Concentric sun rings */}
            <div className="relative w-80 h-80">
              {[1, 0.75, 0.5, 0.25].map((scale, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border"
                  style={{
                    transform: `scale(${scale})`,
                    borderColor: `rgba(245,158,11,${0.08 + i * 0.07})`,
                    top: `${(1 - scale) * 50}%`,
                    left: `${(1 - scale) * 50}%`,
                    width: `${scale * 100}%`,
                    height: `${scale * 100}%`,
                  }}
                />
              ))}
              {/* Core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-amber-500 flex items-center justify-center shadow-[0_0_80px_rgba(245,158,11,0.5)]">
                  <span className="text-3xl font-black text-slate-950" style={{ fontFamily: "var(--font-playfair)" }}>F</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
