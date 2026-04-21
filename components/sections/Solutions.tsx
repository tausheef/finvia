"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BarChart3, Globe, Lock, Cpu, PiggyBank, LineChart } from "lucide-react";

const solutions = [
  {
    icon: BarChart3,
    title: "Smart Portfolio",
    desc: "AI-driven allocation across equities, bonds, and alternatives — rebalanced in real time.",
    color: "#f59e0b",
  },
  {
    icon: Globe,
    title: "Global Markets",
    desc: "Access 50+ global exchanges with institutional pricing and zero hidden fees.",
    color: "#f97316",
  },
  {
    icon: Lock,
    title: "Wealth Protection",
    desc: "Multi-layer security with biometric authentication and 256-bit encryption.",
    color: "#fbbf24",
  },
  {
    icon: Cpu,
    title: "Finvia AI",
    desc: "Your personal financial advisor — available 24/7, trained on millions of market events.",
    color: "#f59e0b",
  },
  {
    icon: PiggyBank,
    title: "Goal Savings",
    desc: "Set, track, and achieve financial milestones with adaptive savings plans.",
    color: "#f97316",
  },
  {
    icon: LineChart,
    title: "Analytics Suite",
    desc: "Professional-grade charts, risk metrics, and performance reports in one dashboard.",
    color: "#fbbf24",
  },
];

export default function Solutions() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solutions" ref={ref} className="relative py-32 px-6 bg-slate-950">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(circle, #f59e0b 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
            What We Offer
          </span>
          <h2
            className="text-4xl md:text-6xl font-black text-white max-w-xl leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Solutions built for{" "}
            <em className="not-italic text-amber-400">every</em> investor
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative p-7 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-amber-500/40 hover:bg-slate-900 transition-all duration-400 cursor-pointer overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top left, ${s.color}10 0%, transparent 70%)` }}
              />

              <s.icon
                size={28}
                className="mb-5 transition-transform duration-300 group-hover:-translate-y-1"
                style={{ color: s.color }}
              />
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {s.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>

              {/* Arrow appear on hover */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                <span className="text-amber-500 text-lg">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
