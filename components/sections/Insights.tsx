"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const tickers = [
  { sym: "AAPL", price: "189.45", change: "+1.2%" },
  { sym: "GOOGL", price: "2,843.10", change: "+0.8%" },
  { sym: "TSLA", price: "241.80", change: "-0.5%" },
  { sym: "MSFT", price: "378.90", change: "+1.5%" },
  { sym: "AMZN", price: "3,456.20", change: "+2.1%" },
  { sym: "BTC", price: "67,200", change: "+3.4%" },
  { sym: "ETH", price: "3,210", change: "+1.9%" },
  { sym: "NVDA", price: "875.30", change: "+2.8%" },
];

const insights = [
  {
    tag: "Markets",
    title: "Why emerging markets are quietly outperforming in 2026",
    time: "4 min read",
  },
  {
    tag: "Strategy",
    title: "The Finvia AI model — how we predict volatility before it happens",
    time: "6 min read",
  },
  {
    tag: "Crypto",
    title: "Bitcoin's new cycle and what it means for diversified portfolios",
    time: "5 min read",
  },
];

export default function Insights() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="insights" ref={ref} className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Ticker tape */}
      <div className="relative overflow-hidden border-y border-slate-800/60 bg-slate-900/30 py-3 mb-24">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="flex gap-10 whitespace-nowrap"
        >
          {[...tickers, ...tickers].map((t, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="font-bold text-white">{t.sym}</span>
              <span className="text-slate-400">{t.price}</span>
              <span
                className={`flex items-center gap-0.5 text-xs font-semibold ${
                  t.change.startsWith("+") ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {t.change.startsWith("+") ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {t.change}
              </span>
              <span className="text-slate-700 mx-2">|</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
              Finvia Insights
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ideas that move markets
            </h2>
          </div>
          <a
            href="#"
            className="text-sm text-amber-400 hover:text-amber-300 transition-colors font-medium whitespace-nowrap"
          >
            View all articles →
          </a>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {insights.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-amber-500/30 transition-all duration-300 cursor-pointer"
            >
              {/* Image placeholder with gradient */}
              <div
                className="h-44 w-full"
                style={{
                  background: `linear-gradient(135deg, #1a0f00 0%, ${
                    ["#2d1a00", "#1a2d00", "#001a2d"][i]
                  } 100%)`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center opacity-20">
                  <svg viewBox="0 0 100 100" className="w-20 h-20">
                    <circle cx="50" cy="50" r="20" fill="#f59e0b" />
                    <line x1="50" y1="50" x2="90" y2="50" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="50" y1="50" x2="70" y2="15.36" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="50" y1="50" x2="30" y2="15.36" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="50" y1="50" x2="10" y2="50" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="50" y1="50" x2="30" y2="84.64" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                    <line x1="50" y1="50" x2="70" y2="84.64" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-500 mb-3 block">
                  {item.tag}
                </span>
                <h3
                  className="text-base font-bold text-white leading-snug mb-3 group-hover:text-amber-200 transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.title}
                </h3>
                <span className="text-xs text-slate-500">{item.time}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
