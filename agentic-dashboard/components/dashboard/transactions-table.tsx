"use client";

import { transactions } from "@/lib/data";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconFilter, IconSearch } from "@tabler/icons-react";
import { clsx } from "clsx";

const categories = Array.from(new Set(transactions.map((item) => item.category)));
const methods = Array.from(new Set(transactions.map((item) => item.method)));

export function TransactionsTable() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesCategory =
        categoryFilter === "All" || transaction.category === categoryFilter;
      const matchesMethod = methodFilter === "All" || transaction.method === methodFilter;
      const matchesQuery =
        query.length === 0 ||
        transaction.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesMethod && matchesQuery;
    });
  }, [categoryFilter, methodFilter, query]);

  return (
    <section className="glass rounded-3xl p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
          <p className="text-sm text-silver-200">
            Filters are AI-assisted; the assistant predicts the most relevant categories.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <IconSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="rounded-2xl bg-white/5 py-2 pl-9 pr-3 text-sm text-white placeholder:text-silver-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/70"
              placeholder="Search details"
            />
          </div>

          <FilterPill
            label="Category"
            value={categoryFilter}
            onSelect={setCategoryFilter}
            options={["All", ...categories]}
          />

          <FilterPill
            label="Method"
            value={methodFilter}
            onSelect={setMethodFilter}
            options={["All", ...methods]}
          />
        </div>
      </header>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/5">
        <div className="grid grid-cols-[120px_1.5fr_1fr_140px_140px] bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-silver-200">
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Method</span>
        </div>

        <div className="divide-y divide-white/5">
          <AnimatePresence initial={false}>
            {filtered.map((transaction) => (
              <motion.button
                key={transaction.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid w-full grid-cols-[120px_1.5fr_1fr_140px_140px] items-center bg-transparent px-6 py-4 text-sm text-silver-100 transition hover:bg-white/5 hover:text-white"
              >
                <span className="font-medium">{transaction.date}</span>
                <span className="text-left">{transaction.description}</span>
                <span className="text-left text-silver-200">{transaction.category}</span>
                <span
                  className={clsx(
                    "text-right font-semibold",
                    transaction.amount < 0 ? "text-rose-300" : "text-mint-400"
                  )}
                >
                  {transaction.amount < 0 ? "-" : "+"}₹
                  {Math.abs(transaction.amount).toLocaleString("en-IN")}
                </span>
                <span className="text-right text-silver-200">{transaction.method}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

type FilterPillProps = {
  label: string;
  value: string;
  options: string[];
  onSelect: (value: string) => void;
};

function FilterPill({ label, value, options, onSelect }: FilterPillProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-silver-200 transition hover:bg-white/10 hover:text-white"
      >
        <IconFilter className="h-4 w-4 text-mint-400" />
        {label}: {value}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="glass absolute right-0 z-30 mt-2 w-48 space-y-1 rounded-2xl bg-[#0c2038]/95 p-2 text-sm text-silver-200 backdrop-blur-xl"
          >
            {options.map((option) => (
              <li key={option}>
                <button
                  onClick={() => {
                    onSelect(option);
                    setOpen(false);
                  }}
                  className={clsx(
                    "w-full rounded-xl px-3 py-2 text-left transition",
                    option === value
                      ? "bg-white/10 text-mint-400"
                      : "hover:bg-white/10 hover:text-white"
                  )}
                >
                  {option}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
