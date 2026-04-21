"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 overflow-hidden bg-slate-950">
      {/* Background glow */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(245,158,11,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Sun icon */}
          <div className="flex justify-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 relative"
            >
              {[0,45,90,135,180,225,270,315].map((deg, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    width: i % 2 === 0 ? "26px" : "18px",
                    height: "2px",
                    background: "#f59e0b",
                    marginTop: "-1px",
                    marginLeft: "0",
                    transformOrigin: "0 50%",
                    transform: `rotate(${deg}deg)`,
                    opacity: i % 2 === 0 ? 1 : 0.4,
                    borderRadius: "2px",
                  }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-amber-500" />
              </div>
            </motion.div>
          </div>

          <h2
            className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ready to illuminate
            <br />
            <span style={{ color: "#f59e0b" }}>your financial future?</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Join 180,000+ investors who trust Finvia to guide their wealth. Start free — no credit card required.
          </p>

          {/* Email capture */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto mb-8">
            <div className="relative flex-1">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-10 pr-4 py-3.5 rounded-full bg-slate-900 border border-slate-700 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-amber-500 text-slate-950 font-semibold text-sm hover:bg-amber-400 transition-all duration-200 hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] whitespace-nowrap">
              Get Started
              <ArrowRight size={15} />
            </button>
          </div>

          <p className="text-xs text-slate-600">
            By signing up, you agree to our{" "}
            <a href="#" className="text-slate-500 hover:text-amber-400 underline">Terms of Service</a> and{" "}
            <a href="#" className="text-slate-500 hover:text-amber-400 underline">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
