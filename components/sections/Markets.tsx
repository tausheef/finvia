"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

const markets = [
  { name: "S&P 500", value: "5,248.32", change: "+1.24%", up: true, region: "US Equities" },
  { name: "NIFTY 50", value: "22,147.90", change: "+0.87%", up: true, region: "India" },
  { name: "NASDAQ", value: "16,432.15", change: "+1.58%", up: true, region: "US Tech" },
  { name: "DAX", value: "18,092.43", change: "-0.31%", up: false, region: "Germany" },
  { name: "FTSE 100", value: "8,132.60", change: "+0.42%", up: true, region: "UK" },
  { name: "Nikkei 225", value: "39,803.14", change: "+0.65%", up: true, region: "Japan" },
  { name: "Gold", value: "$2,342.80", change: "+0.19%", up: true, region: "Commodity" },
  { name: "Crude Oil", value: "$82.47", change: "-1.02%", up: false, region: "Energy" },
];

const sparklineData = [
  [30, 45, 38, 55, 48, 62, 58, 70, 65, 80, 75, 85],
  [50, 42, 55, 48, 60, 52, 65, 58, 70, 62, 78, 72],
  [20, 35, 28, 42, 38, 50, 45, 58, 52, 65, 60, 72],
  [60, 52, 65, 48, 55, 45, 52, 38, 45, 35, 42, 30],
];

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80, h = 30;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={up ? "#34d399" : "#f87171"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Markets() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="markets" ref={ref} className="relative py-32 px-6 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #020617 0%, #050d1a 100%)" }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
              Live Markets
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}>
              Global markets,{" "}
              <span className="text-amber-400">at a glance</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">
            <Activity size={11} className="animate-pulse" />
            Live data
          </div>
        </motion.div>

        {/* Markets table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/40"
        >
          {/* Table header */}
          <div className="grid grid-cols-4 gap-4 px-6 py-3 border-b border-slate-800 bg-slate-900/60">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Market</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Price</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right hidden sm:block">24h</span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right hidden md:block">Trend</span>
          </div>

          {markets.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
              className="grid grid-cols-4 gap-4 px-6 py-4 border-b border-slate-800/50 last:border-0 hover:bg-slate-800/30 transition-colors cursor-pointer items-center"
            >
              <div>
                <div className="font-semibold text-white text-sm">{m.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{m.region}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm text-white font-medium">{m.value}</div>
              </div>
              <div className={`text-right hidden sm:flex items-center justify-end gap-1 text-sm font-semibold ${m.up ? "text-emerald-400" : "text-red-400"}`}>
                {m.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                {m.change}
              </div>
              <div className="hidden md:flex justify-end">
                <Sparkline data={sparklineData[i % 4]} up={m.up} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <a href="#" className="text-sm text-amber-400 hover:text-amber-300 transition-colors font-medium">
            View full market dashboard →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
