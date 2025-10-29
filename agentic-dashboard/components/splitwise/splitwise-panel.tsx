"use client";

import { splitwiseGroups } from "@/lib/data";
import { motion } from "framer-motion";
import {
  IconAlertCircle,
  IconArrowRight,
  IconCash,
  IconMessageChatbot
} from "@tabler/icons-react";
import { nanoid } from "nanoid";
import { useState } from "react";

type SettlementSuggestion = {
  id: string;
  members: string;
  amount: number;
  message: string;
};

const smartSettlements: SettlementSuggestion[] = [
  {
    id: nanoid(),
    members: "Aisha → Neel",
    amount: 1850,
    message: "Use UPI at lunch break; historically paid within 45 mins."
  },
  {
    id: nanoid(),
    members: "Rehan → You",
    amount: 3200,
    message: "Trigger autopay reminder for 7 PM when he checks Splitwise."
  }
];

export function SplitwisePanel() {
  const [selectedGroup, setSelectedGroup] = useState(splitwiseGroups[0]);

  return (
    <section className="glass rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Splitwise AI Settlement</h3>
          <p className="text-sm text-silver-200">
            AI balances shared expenses, predicts delays, and orchestrates nudges.
          </p>
        </div>
        <button className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
          Create Smart Group
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-3">
          {splitwiseGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              className={`w-full rounded-2xl border border-white/10 px-4 py-3 text-left transition ${
                selectedGroup.id === group.id ? "bg-white/10 text-white" : "text-silver-200"
              }`}
            >
              <h4 className="text-sm font-semibold text-white">{group.name}</h4>
              <p className="text-xs text-silver-300">
                {group.members.length} members • AI owes tracking
              </p>
            </button>
          ))}
        </div>

        <motion.div
          key={selectedGroup.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white/5 p-6"
        >
          <h4 className="text-lg font-semibold text-white">{selectedGroup.name}</h4>
          <p className="mt-2 text-sm text-silver-300">{selectedGroup.smartTip}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-gradient-card p-5 text-white shadow-neon">
              <p className="text-xs uppercase tracking-widest text-white/80">You Owe</p>
              <p className="mt-2 text-2xl font-semibold">
                ₹{selectedGroup.youOwe.toLocaleString("en-IN")}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 text-white">
              <p className="text-xs uppercase tracking-widest text-silver-200">You Are Owed</p>
              <p className="mt-2 text-2xl font-semibold">
                ₹{selectedGroup.youAreOwed.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <div className="glass-divider mt-6" />

          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-mint-300">
              <IconMessageChatbot className="h-5 w-5" />
              AI Settlement Blueprint
            </div>
            <ul className="space-y-4">
              {smartSettlements.map((settlement) => (
                <li
                  key={settlement.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-silver-100"
                >
                  <div className="flex items-center justify-between text-white">
                    <span className="font-semibold">{settlement.members}</span>
                    <span className="font-semibold text-mint-400">
                      ₹{settlement.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-2 text-silver-300">{settlement.message}</p>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-white/5 p-4 text-sm text-silver-200">
              <div className="flex items-center gap-2 text-white">
                <IconAlertCircle className="h-4 w-4 text-amber-300" />
                Smart Reminder
              </div>
              <p className="mt-2">
                Send nudges in preferred language and voice. Tap to schedule daily, weekly, or until
                paid.
              </p>
              <button className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-white/20">
                Automate Reminder <IconArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="glass-divider mt-6" />

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-sapphire-500/20 to-mint-400/20 p-6 text-sm text-silver-100">
        <IconCash className="h-6 w-6 text-mint-300" />
        <p>
          AI calculates optimal settlements combining wallet balance, credit card rewards, and loan
          cycles. Activate in Settings to reduce group debt loops by 42%.
        </p>
      </div>
    </section>
  );
}
