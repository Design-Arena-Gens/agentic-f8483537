"use client";

import { IconBell, IconChevronDown, IconSearch, IconUser } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { languages } from "@/lib/data";
import { LanguageSelect } from "@/components/ui/language-select";

export function TopNav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState(languages[0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.body.classList.toggle("light", theme === "light");
  }, [theme, mounted]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass flex h-[var(--nav-height)] items-center justify-between rounded-3xl px-6"
    >
      <div className="flex items-center gap-3">
        <div className="relative flex items-center text-sm text-silver-200">
          <IconSearch className="absolute left-3 h-4 w-4 text-cyan-500" />
          <input
            type="text"
            placeholder="Search transactions, cards, AI tips..."
            className="w-72 rounded-2xl bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder:text-silver-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/70"
          />
        </div>
        <LanguageSelect language={language} onChange={setLanguage} />
      </div>
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2 text-sm font-medium text-silver-200">
          <span>AI Mode</span>
          <Switch
            checked={theme === "dark"}
            onCheckedChange={(val) => setTheme(val ? "dark" : "light")}
          />
        </div>
        <button className="relative rounded-2xl bg-white/5 p-3 text-silver-200 transition hover:text-white">
          <IconBell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-mint-400 text-[10px] font-semibold text-sapphire-600">
            3
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-card shadow-neon">
            <IconUser className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Neha Arora</p>
            <p className="text-xs text-silver-200">AI Finance Pro</p>
          </div>
          <IconChevronDown className="h-4 w-4 text-silver-200" />
        </div>
      </div>
    </motion.header>
  );
}
