"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { IconLanguage } from "@tabler/icons-react";
import { languages } from "@/lib/data";
import { clsx } from "clsx";

type Language = (typeof languages)[number];

type Props = {
  language: Language;
  onChange: (language: Language) => void;
};

export function LanguageSelect({ language, onChange }: Props) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="glass flex items-center gap-2 rounded-2xl px-4 py-2 text-sm text-silver-200 transition hover:text-white">
          <IconLanguage className="h-5 w-5 text-mint-400" />
          <span>{language.label}</span>
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        align="start"
        sideOffset={12}
        className="glass rounded-2xl bg-[#0a182c]/95 p-2 text-sm text-white shadow-neon backdrop-blur-xl"
      >
        {languages.map((item) => (
          <DropdownMenu.Item
            key={item.code}
            onSelect={() => onChange(item)}
            className={clsx(
              "cursor-pointer rounded-xl px-4 py-2 transition",
              item.code === language.code
                ? "bg-white/10 text-mint-400"
                : "text-silver-200 hover:bg-white/10 hover:text-white"
            )}
          >
            {item.label}
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
