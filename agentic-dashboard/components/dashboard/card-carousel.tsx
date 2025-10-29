"use client";

import { cards } from "@/lib/data";
import { IconChevronLeft, IconChevronRight, IconCurrencyRupee } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

export function CardCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = (newIndex: number) => {
    const container = containerRef.current;
    if (!container) return;
    const width = container.clientWidth;
    container.scrollTo({
      left: width * newIndex,
      behavior: "smooth"
    });
    setIndex(newIndex);
  };

  return (
    <section className="glass rounded-3xl p-6">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Credit Cards</h3>
          <p className="text-sm text-silver-200">
            Unified card insights with AI limit guardrails and utilisation forecasts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollToIndex(Math.max(0, index - 1))}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <IconChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollToIndex(Math.min(cards.length - 1, index + 1))}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <IconChevronRight className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div
        ref={containerRef}
        className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-hidden"
      >
        {cards.map((card) => {
          const utilisation = Math.round((card.balance / card.limit) * 100);
          return (
            <motion.div
              key={card.id}
              whileHover={{ rotateX: 5, rotateY: -5 }}
              className={`relative min-w-[320px] flex-1 snap-center overflow-hidden rounded-3xl bg-gradient-to-br ${card.gradient} p-6 shadow-neon`}
            >
              <div className="flex items-center justify-between text-white/80">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em]">AI Limit Sync</p>
                  <h4 className="mt-2 text-xl font-semibold text-white">{card.name}</h4>
                </div>
                <IconCurrencyRupee className="h-7 w-7 text-white/80" />
              </div>

              <div className="mt-8 space-y-3 text-white">
                <div>
                  <p className="text-xs uppercase text-white/70">Outstanding Balance</p>
                  <p className="text-2xl font-semibold">
                    ₹{card.balance.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="flex justify-between text-sm text-white/80">
                  <span>Limit</span>
                  <span>₹{card.limit.toLocaleString("en-IN")}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/30">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${utilisation}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-white"
                  />
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-white/70">
                  <span>Utilisation</span>
                  <span>{utilisation}%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
