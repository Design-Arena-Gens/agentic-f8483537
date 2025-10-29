"use client";

import { IconFileDownload, IconGlobe, IconRobotFace, IconSparkles } from "@tabler/icons-react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import { useState } from "react";

const features = [
  {
    title: "Smart Category Auto-detection",
    description:
      "LLM powered classification analyses merchants, context, and historic tags in milliseconds.",
    icon: IconRobotFace
  },
  {
    title: "Conversational Finance Chatbot",
    description:
      "Ask natural language queries in chat or voice. Get explanations, advice, and automation flows.",
    icon: IconSparkles
  },
  {
    title: "Multi-language + Voice Control",
    description:
      "Seamlessly switch between English, Hindi, and Spanish with bilingual voice synthesis.",
    icon: IconGlobe
  }
];

export function AiAutomation() {
  const [generating, setGenerating] = useState(false);

  const generatePdf = async () => {
    setGenerating(true);
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("AI Finance Monthly Summary", 14, 22);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Period: June 2024", 14, 32);
    doc.text("Total Balance: ₹4,58,920", 14, 42);
    doc.text("Key Insight: Food & Dining spend overshot budget by 18%.", 14, 52);
    doc.text("Recommendation: Shift ₹2,500 from Entertainment budget.", 14, 62);
    doc.text("Cashback Unlocked: ₹14,850", 14, 72);
    doc.text("Splitwise AI: Net positive ₹1,350; all reminders scheduled.", 14, 82);
    doc.save("ai-finance-summary.pdf");
    setGenerating(false);
  };

  return (
    <section className="glass rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Advanced AI Automations</h3>
          <p className="text-sm text-silver-200">
            Deploy generative finance agents, export narratives, and orchestrate autopilots.
          </p>
        </div>
        <button
          onClick={generatePdf}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-card px-4 py-2 text-sm font-semibold text-white shadow-neon transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <IconFileDownload className="h-5 w-5" />
          {generating ? "Generating..." : "Export AI PDF"}
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-5"
            >
              <span className="inline-flex rounded-full bg-gradient-card p-2 text-white shadow-neon">
                <Icon className="h-5 w-5" />
              </span>
              <h4 className="mt-3 text-base font-semibold text-white">{feature.title}</h4>
              <p className="mt-2 text-sm text-silver-200">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
