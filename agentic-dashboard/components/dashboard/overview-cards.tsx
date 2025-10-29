"use client";

import { overviewMetrics } from "@/lib/data";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

const trendColors: Record<string, string> = {
  positive: "text-mint-400",
  warning: "text-amber-300",
  neutral: "text-silver-200"
};

export function OverviewCards() {
  return (
    <div className="glass mt-6 rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Portfolio Overview</h3>
          <p className="mt-1 text-sm text-silver-200">
            AI recalibrates every 4 hours based on transactions, investments, and budgets.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewMetrics.map((metric, idx) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04, duration: 0.4 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5"
          >
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 100% 0%, rgba(45,212,191,0.25), transparent 55%)"
              }}
            />
            <div className="relative z-10 space-y-2">
              <p className="text-xs uppercase tracking-widest text-silver-200">
                {metric.label}
              </p>
              <div className="flex items-end justify-between">
                <h4 className="text-2xl font-semibold text-white">{metric.value}</h4>
                <span
                  className={clsx(
                    "flex items-center gap-1 text-sm font-semibold",
                    trendColors[metric.trend]
                  )}
                >
                  {metric.trend === "warning" ? <IconTrendingDown /> : <IconTrendingUp />}
                  {metric.change}
                </span>
              </div>
              {metric.cta && (
                <button className="rounded-xl bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20">
                  {metric.cta}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
