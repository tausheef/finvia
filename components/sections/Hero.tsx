"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const sunOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const stats = [
    { icon: TrendingUp, label: "AUM Managed", value: "$4.2B+" },
    { icon: Shield, label: "Security Rating", value: "AAA" },
    { icon: Zap, label: "Active Users", value: "180K+" },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, #1a0f00 0%, #020617 60%)" }}
    >
      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(245,158,11,0.15) 0%, transparent 70%)" }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(245,158,11,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Animated sun */}
      <motion.div
        style={{ y: sunY, opacity: sunOpacity }}
        className="absolute top-16 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="relative w-72 h-72 opacity-20"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 origin-left"
              style={{ transform: `rotate(${i * 30}deg)`, width: "50%", height: "2px", marginTop: "-1px", marginLeft: "0" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(to right, #f59e0b, transparent)`,
                  width: i % 3 === 0 ? "100%" : "60%",
                  opacity: i % 3 === 0 ? 1 : 0.5,
                }}
              />
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-amber-500" />
          </div>
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div style={{ y: textY }} className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-32">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-medium tracking-widest uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Redefining Finance Through Innovation
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="text-white">Your wealth,</span>
          <br />
          <span style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            illuminated.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Finvia brings institutional-grade intelligence to personal finance — combining deep market analytics with human-centered design to grow what matters most.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#solutions"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.5)]"
          >
            Start Investing
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#about"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-slate-700 text-slate-300 font-medium text-sm hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
          >
            Learn More
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="grid grid-cols-3 gap-px bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-800"
        >
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center py-5 px-4 bg-slate-950/80 hover:bg-slate-900/80 transition-colors">
              <Icon size={16} className="text-amber-500 mb-2" />
              <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}
