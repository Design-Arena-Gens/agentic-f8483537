"use client";

import { aiInsights } from "@/lib/data";
import { IconAlertTriangle, IconArrowUpRight, IconSparkles } from "@tabler/icons-react";
import { motion } from "framer-motion";

const trendClasses: Record<string, string> = {
  critical: "bg-gradient-to-r from-rose-500/80 to-orange-400/80 text-white",
  warning: "bg-gradient-to-r from-amber-400/60 to-mint-400/50 text-sapphire-900",
  positive: "bg-gradient-to-r from-mint-400/80 to-cyan-400/80 text-sapphire-900",
  neutral: "bg-white/10 text-white"
};

export function AIInsights() {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">AI Insights</h3>
          <p className="mt-1 text-sm text-silver-200">
            Hyper-personalised nudges generated from your finance graph in real time.
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-mint-300">
          <IconSparkles className="h-4 w-4" /> Live
        </span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {aiInsights.map((insight, idx) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.45, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5"
          >
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 0 0, rgba(59,130,246,0.35), transparent 55%)"
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${trendClasses[insight.trend]}`}>
                <IconAlertTriangle className="h-3.5 w-3.5" />
                {insight.trend.toUpperCase()}
              </div>
              <h4 className="text-base font-semibold text-white">{insight.title}</h4>
              <p className="text-sm text-silver-200">{insight.summary}</p>
              <button className="flex items-center text-sm font-semibold text-mint-400 transition hover:text-white">
                {insight.action} <IconArrowUpRight className="ml-1 h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
