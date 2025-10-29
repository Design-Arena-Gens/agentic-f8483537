"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { clsx } from "clsx";
import {
  IconAdjustments,
  IconCreditCard,
  IconDashboard,
  IconFiles,
  IconLayoutGrid,
  IconReceipt2,
  IconSparkles
} from "@tabler/icons-react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Dashboard", href: "/", icon: IconDashboard },
  { label: "Analytics", href: "/analytics", icon: IconLayoutGrid },
  { label: "Receipts", href: "/receipts", icon: IconReceipt2 },
  { label: "Cards", href: "/cards", icon: IconCreditCard },
  { label: "Splitwise", href: "/splitwise", icon: IconFiles },
  { label: "Settings", href: "/settings", icon: IconAdjustments }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass relative flex h-full w-64 flex-col justify-between rounded-3xl p-6"
    >
      <div>
        <Link href="/" className="mb-10 flex items-center gap-3 text-xl font-semibold">
          <div className="rounded-2xl bg-gradient-card p-2 shadow-neon">
            <IconSparkles className="h-6 w-6 text-white" />
          </div>
          <span className="font-orbitron text-lg uppercase tracking-[0.35em] text-silver-200">
            AINexus
          </span>
        </Link>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={clsx(
                  "group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-white/10 text-mint-400 shadow-neon"
                    : "text-silver-200 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActive"
                    className="absolute inset-0 rounded-2xl bg-white/10"
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  />
                )}
                <Icon className="relative z-10 h-5 w-5" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="rounded-3xl bg-gradient-card p-5 shadow-neon">
        <p className="text-xs uppercase tracking-widest text-white/70">AI Subscription</p>
        <h4 className="mt-2 text-lg font-semibold text-white">Premium Copilot</h4>
        <p className="mt-1 text-sm text-white/80">
          Unlock predictive automation, voice settlements, and personal finance agents.
        </p>
        <button className="mt-4 w-full rounded-xl bg-white/20 py-2 text-sm font-semibold text-white transition hover:bg-white/30">
          Upgrade
        </button>
      </div>
    </motion.aside>
  );
}
