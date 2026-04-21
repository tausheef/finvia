"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    tagline: "Perfect for getting started",
    color: "#94a3b8",
    features: [
      "Up to ₹5L portfolio tracking",
      "Basic market data",
      "3 watchlists",
      "Monthly reports",
      "Community support",
    ],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Growth",
    monthly: 999,
    yearly: 799,
    tagline: "For serious investors",
    color: "#f59e0b",
    features: [
      "Unlimited portfolio tracking",
      "Real-time market data",
      "Finvia AI Advisor",
      "Advanced analytics suite",
      "Weekly insights reports",
      "Priority support",
    ],
    cta: "Start 14-day Trial",
    highlight: true,
  },
  {
    name: "Elite",
    monthly: 2999,
    yearly: 2399,
    tagline: "Institutional-grade tools",
    color: "#f97316",
    features: [
      "Everything in Growth",
      "Multi-account management",
      "API access",
      "Custom alerts & automations",
      "Dedicated advisor",
      "White-glove onboarding",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" ref={ref} className="relative py-32 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-500 mb-4 block">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Simple, transparent pricing
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            No hidden fees. No surprises. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-sm ${!yearly ? "text-white" : "text-slate-500"}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${yearly ? "bg-amber-500" : "bg-slate-700"}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${yearly ? "left-7" : "left-1"}`} />
            </button>
            <span className={`text-sm ${yearly ? "text-white" : "text-slate-500"}`}>
              Yearly
              <span className="ml-1.5 text-xs bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">
                Save 20%
              </span>
            </span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 border transition-all duration-300 ${
                plan.highlight
                  ? "border-amber-500/60 bg-gradient-to-b from-amber-500/10 to-slate-900/80 shadow-[0_0_60px_rgba(245,158,11,0.15)]"
                  : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold">
                  <Zap size={10} />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold mb-1" style={{ color: plan.color, fontFamily: "var(--font-playfair)" }}>
                  {plan.name}
                </h3>
                <p className="text-xs text-slate-500 mb-4">{plan.tagline}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-white" style={{ fontFamily: "var(--font-playfair)" }}>
                    {plan.monthly === 0 ? "Free" : `₹${yearly ? plan.yearly : plan.monthly}`}
                  </span>
                  {plan.monthly > 0 && (
                    <span className="text-slate-500 text-sm pb-1">/mo</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  plan.highlight
                    ? "bg-amber-500 text-slate-950 hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                    : "border border-slate-700 text-slate-300 hover:border-amber-500/50 hover:text-amber-400"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
