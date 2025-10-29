"use client";

import { AppScaffold } from "@/components/layout/app-scaffold";
import { useReceipts } from "@/components/providers/receipt-provider";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowUpRight } from "@tabler/icons-react";

export default function ReceiptsPage() {
  const { receipts } = useReceipts();

  return (
    <AppScaffold>
      <section className="space-y-6">
        <header className="glass rounded-3xl p-6">
          <h1 className="text-lg font-semibold text-white">AI Receipt Vault</h1>
          <p className="mt-1 text-sm text-silver-200">
            All AI-extracted receipts, searchable via natural language or voice.
          </p>
        </header>

        <div className="grid gap-4">
          {receipts.map((receipt, idx) => (
            <motion.div
              key={receipt.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="glass flex flex-wrap items-center justify-between rounded-3xl p-5 text-white"
            >
              <div>
                <p className="text-sm font-semibold">{receipt.merchant}</p>
                <p className="text-xs uppercase tracking-widest text-silver-300">
                  {receipt.date} • {receipt.category}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-mint-300">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </span>
                <Link
                  href={`/receipts/${receipt.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white/20"
                >
                  View <IconArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </AppScaffold>
  );
}
