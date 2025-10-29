"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { IconRobot, IconUpload } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { AiReceipt } from "@/lib/types";
import { useReceipts } from "@/components/providers/receipt-provider";
import Link from "next/link";

const aiCategories = [
  { keywords: ["coffee", "cafe", "restaurant", "burger"], label: "Food & Dining" },
  { keywords: ["flight", "hotel", "uber", "travel"], label: "Travel" },
  { keywords: ["grocery", "supermarket", "hypermarket"], label: "Groceries" },
  { keywords: ["medic", "pharmacy", "hospital"], label: "Health" },
  { keywords: ["electric", "water", "wifi"], label: "Utilities" },
  { keywords: ["movie", "entertainment", "subscription"], label: "Entertainment" }
];

function inferCategory(text: string) {
  const lower = text.toLowerCase();
  for (const entry of aiCategories) {
    if (entry.keywords.some((keyword) => lower.includes(keyword))) {
      return entry.label;
    }
  }
  return "Miscellaneous";
}

function randomSummary(merchant: string, amount: number) {
  return `AI extracted ₹${amount} spent at ${merchant}. Smart tag applied based on your historical pattern.`;
}

export function AiReceiptScanner() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { receipts, addReceipt } = useReceipts();
  const [open, setOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [extracted, setExtracted] = useState<AiReceipt | null>(null);

  const handleFile = async (file: File) => {
    setIsScanning(true);
    const merchant = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");

    const amount = Math.round(500 + Math.random() * 4000);
    const category = inferCategory(merchant);
    const result = addReceipt({
      amount,
      category,
      date: new Date().toISOString().slice(0, 10),
      merchant: merchant.length > 0 ? merchant : "Smart Receipt",
      summary: randomSummary(merchant.length > 0 ? merchant : "Smart Receipt", amount),
      fileName: file.name
    });
    setExtracted(result);
    setIsScanning(false);
  };

  const onFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    handleFile(files[0]);
  };

  const recent = useMemo(
    () => receipts.slice(0, 5),
    [receipts]
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="floating-button">
          <IconUpload className="h-7 w-7 text-white" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl" />
        <Dialog.Content className="fixed inset-0 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass relative w-full max-w-4xl rounded-3xl border border-white/10 bg-[#08172c]/95 p-8 text-white"
          >
            <Dialog.Close className="absolute right-6 top-6 rounded-full bg-white/10 px-3 py-1 text-sm text-silver-200 transition hover:bg-white/20 hover:text-white">
              Close
            </Dialog.Close>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-6 text-center">
                <div className="flex flex-col items-center gap-4 text-silver-200">
                  <div className="rounded-full bg-gradient-card p-4 text-white shadow-neon">
                    <IconRobot className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">AI Receipt Scanner</h3>
                  <p className="text-sm text-silver-200">
                    Drag & drop PDF or images. Neural OCR extracts essentials, auto-categorises,
                    and syncs to analytics instantly.
                  </p>
                  <button
                    onClick={() => inputRef.current?.click()}
                    className="rounded-full bg-gradient-card px-6 py-2 text-sm font-semibold text-white shadow-neon transition hover:scale-105"
                  >
                    Upload Receipt
                  </button>
                  <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,image/*"
                    onChange={(event) => onFilesSelected(event.target.files)}
                    className="hidden"
                  />
                  <p className="text-xs uppercase tracking-widest text-silver-300">
                    Quick Tip: say “Scan Starbucks receipt” to the voice copilot
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm uppercase tracking-widest text-silver-200">
                  Extraction Summary
                </h4>
                <AnimatePresence mode="wait">
                  {isScanning && (
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="rounded-3xl bg-white/5 p-6"
                    >
                      <p className="text-sm text-silver-200">Processing with quantum OCR...</p>
                      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity }}
                          className="h-full bg-gradient-card"
                        />
                      </div>
                    </motion.div>
                  )}
                  {!isScanning && extracted && (
                    <motion.div
                      key={extracted.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="rounded-3xl bg-white/5 p-6"
                    >
                      <h5 className="text-lg font-semibold text-white">
                        {extracted.merchant}
                      </h5>
                      <div className="mt-3 space-y-2 text-sm text-silver-200">
                        <p>Date: {extracted.date}</p>
                        <p>Amount: ₹{extracted.amount.toLocaleString("en-IN")}</p>
                        <p>Category: {extracted.category}</p>
                        <p>{extracted.summary}</p>
                      </div>
                      <Link
                        href={`/receipts/${extracted.id}`}
                        className="mt-4 inline-flex rounded-full bg-gradient-card px-4 py-2 text-sm font-semibold text-white shadow-neon transition hover:scale-[1.02]"
                      >
                        View Receipt Detail
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="glass-divider" />
                <div>
                  <h5 className="text-xs uppercase tracking-widest text-silver-300">
                    Recent AI Captures
                  </h5>
                  <ul className="mt-3 space-y-3">
                    {recent.map((receipt) => (
                      <li key={receipt.id}>
                        <Link
                          href={`/receipts/${receipt.id}`}
                          className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-sm text-silver-200 transition hover:bg-white/10 hover:text-white"
                        >
                          <div>
                            <p className="font-semibold text-white">{receipt.merchant}</p>
                            <p className="text-xs text-silver-300">{receipt.date}</p>
                          </div>
                          <span className="font-semibold text-mint-400">
                            ₹{receipt.amount.toLocaleString("en-IN")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
