"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Mehta",
    role: "Entrepreneur, Mumbai",
    quote: "Finvia completely changed how I think about investing. The AI advisor spotted an opportunity in emerging markets I would have missed entirely.",
    stars: 5,
    avatar: "PM",
    color: "#f59e0b",
  },
  {
    name: "James Carter",
    role: "Senior Engineer, London",
    quote: "I've tried 6 platforms. None of them match Finvia's clarity and speed. My portfolio is up 34% since I switched.",
    stars: 5,
    avatar: "JC",
    color: "#f97316",
  },
  {
    name: "Aiko Tanaka",
    role: "Fund Manager, Tokyo",
    quote: "The analytics suite is genuinely institutional-grade. I use it daily for real decisions. Remarkable for a consumer product.",
    stars: 5,
    avatar: "AT",
    color: "#fbbf24",
  },
  {
    name: "Rahul Sharma",
    role: "Startup Founder, Delhi",
    quote: "The goal savings feature helped me plan my Series A runway. Smart, intuitive, and honestly quite beautiful.",
    stars: 5,
    avatar: "RS",
    color: "#f59e0b",
  },
  {
    name: "Sofia Russo",
    role: "CFO, Milan",
    quote: "Finvia bridges the gap between complexity and simplicity. It's the only tool my entire team actually enjoys using.",
    stars: 5,
    avatar: "SR",
    color: "#f97316",
  },
  {
    name: "Marcus Webb",
    role: "Retired Investor, New York",
    quote: "At 62, I was skeptical of fintech. Finvia won me over in 20 minutes. The warmth and trust built into the design is real.",
    stars: 5,
    avatar: "MW",
    color: "#fbbf24",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020617 0%, #080f1f 50%, #020617 100%)" }}
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
            What Investors Say
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Trusted by <span className="text-amber-400">180,000+</span> investors
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-amber-500/30 hover:bg-slate-900/70 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={13} fill="#f59e0b" stroke="none" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-slate-950 flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
