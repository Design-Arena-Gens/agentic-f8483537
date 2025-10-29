"use client";

import { useParams } from "next/navigation";
import { useReceipts } from "@/components/providers/receipt-provider";
import { motion } from "framer-motion";
import { IconArrowLeft, IconFileDescription } from "@tabler/icons-react";
import { useMemo } from "react";
import Link from "next/link";
import { AppScaffold } from "@/components/layout/app-scaffold";

export default function ReceiptDetailPage() {
  const params = useParams<{ id: string }>();
  const { receipts } = useReceipts();
  const receipt = useMemo(
    () => receipts.find((item) => item.id === params.id),
    [params.id, receipts]
  );

  return (
    <AppScaffold>
      {!receipt ? (
        <div className="glass flex flex-col items-center justify-center rounded-3xl p-12 text-center text-white">
          <IconFileDescription className="h-12 w-12 text-silver-200" />
          <h2 className="mt-4 text-2xl font-semibold">Receipt not found</h2>
          <p className="mt-2 text-silver-200">
            The AI archive could not locate this receipt. Please return to dashboard.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-card px-4 py-2 text-sm font-semibold text-white shadow-neon"
          >
            <IconArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </div>
      ) : (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 text-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold">{receipt.merchant}</h1>
              <p className="text-sm text-silver-200">
                Captured via {receipt.source === "upload" ? "AI upload" : "AI archive"} on{" "}
                {receipt.date}
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
            >
              <IconArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="rounded-3xl bg-white/5 p-5">
                <h3 className="text-sm uppercase tracking-widest text-silver-200">AI Summary</h3>
                <p className="mt-3 text-sm text-silver-100">{receipt.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InfoCard label="Amount" value={`₹${receipt.amount.toLocaleString("en-IN")}`} />
                <InfoCard label="Category" value={receipt.category} />
                <InfoCard label="Date" value={receipt.date} />
                <InfoCard label="Source" value={receipt.fileName ?? "AI Inferred"} />
              </div>

              <div className="rounded-3xl bg-white/5 p-5 text-sm text-silver-200">
                <h4 className="text-sm font-semibold text-white">Automation Hooks</h4>
                <ul className="mt-3 space-y-2 list-disc pl-5">
                  <li>Tagged to Food & Dining budgets and cashback category.</li>
                  <li>Stored with OCR text for searchable AI queries.</li>
                  <li>Linked to Splitwise and tax-friendly summary.</li>
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-6 text-center">
              <p className="text-sm text-silver-200">
                Preview coming soon. For now, access the original file via download.
              </p>
              <div className="mt-6 rounded-3xl bg-gradient-card/60 p-6 text-white shadow-neon">
                <p className="text-xs uppercase tracking-[0.4em] text-white/80">AI Vision Mode</p>
                <p className="mt-4 text-3xl font-semibold">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </p>
                <p className="mt-2 text-sm text-white/80">{receipt.category}</p>
                <p className="mt-4 text-sm text-white/70">
                  Voice: “File a report on {receipt.merchant} spend”
                </p>
              </div>

              {receipt.file && (
                <a
                  href={receipt.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block w-full rounded-full bg-gradient-card px-4 py-3 text-sm font-semibold text-white shadow-neon transition hover:scale-[1.02]"
                >
                  View File
                </a>
              )}
            </div>
          </div>
        </motion.section>
      )}
    </AppScaffold>
  );
}

type InfoCardProps = {
  label: string;
  value: string;
};

function InfoCard({ label, value }: InfoCardProps) {
  return (
    <div className="rounded-2xl bg-white/5 p-4">
      <p className="text-xs uppercase tracking-widest text-silver-300">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
