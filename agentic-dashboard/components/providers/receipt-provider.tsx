"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AiReceipt } from "@/lib/types";
import { receiptSamples } from "@/lib/data";
import { nanoid } from "nanoid";

type ReceiptContextType = {
  receipts: AiReceipt[];
  addReceipt: (receipt: Omit<AiReceipt, "id" | "source">) => AiReceipt;
  getReceiptById: (id: string) => AiReceipt | undefined;
};

const ReceiptContext = createContext<ReceiptContextType | undefined>(undefined);

const STORAGE_KEY = "ai-finance-receipts";

export function ReceiptProvider({ children }: { children: React.ReactNode }) {
  const [receipts, setReceipts] = useState<AiReceipt[]>([]);

  useEffect(() => {
    const withSource = receiptSamples.map((item) => ({
      ...item,
      source: "sample" as const
    }));
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored) as AiReceipt[];
        setReceipts([...withSource, ...data]);
      } catch {
        setReceipts(withSource);
      }
    } else {
      setReceipts(withSource);
    }
  }, []);

  useEffect(() => {
    const uploads = receipts.filter((item) => item.source === "upload");
    if (uploads.length === 0) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(uploads));
  }, [receipts]);

  const value = useMemo<ReceiptContextType>(
    () => ({
      receipts,
      addReceipt: (receipt) => {
        const newReceipt: AiReceipt = {
          ...receipt,
          id: nanoid(),
          source: "upload"
        };
        setReceipts((prev) => [newReceipt, ...prev]);
        return newReceipt;
      },
      getReceiptById: (id: string) => receipts.find((receipt) => receipt.id === id)
    }),
    [receipts]
  );

  return <ReceiptContext.Provider value={value}>{children}</ReceiptContext.Provider>;
}

export function useReceipts() {
  const context = useContext(ReceiptContext);
  if (!context) {
    throw new Error("useReceipts must be used within a ReceiptProvider");
  }
  return context;
}
