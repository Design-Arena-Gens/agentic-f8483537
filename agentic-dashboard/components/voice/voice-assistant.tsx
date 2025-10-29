"use client";

import { useEffect, useRef, useState } from "react";
import { VoiceLog } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconMicrophone,
  IconSend,
  IconSparkles,
  IconWaveSine
} from "@tabler/icons-react";
import { nanoid } from "nanoid";
import { useReceipts } from "@/components/providers/receipt-provider";

export function VoiceAssistant() {
  const [logs, setLogs] = useState<VoiceLog[]>([
    {
      id: nanoid(),
      content:
        "Hola Neha! I summarised your week — dining spend is trending high. Ask me for a smart fix!",
      type: "assistant",
      timestamp: new Date().toISOString()
    }
  ]);
  const [listening, setListening] = useState(false);
  const [input, setInput] = useState("");
  const recognitionRef = useRef<any>(null);
  const { addReceipt } = useReceipts();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handlePrompt(transcript);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
  }, []);

  const speak = (message: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  const handlePrompt = (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    setLogs((prev) => [
      ...prev,
      { id: nanoid(), content: trimmed, type: "user", timestamp: new Date().toISOString() }
    ]);

    const response = generateResponse(trimmed);
    setLogs((prev) => [
      ...prev,
      {
        id: nanoid(),
        content: response.message,
        type: "assistant",
        timestamp: new Date().toISOString()
      }
    ]);
    speak(response.voice);

    if (response.createdReceipt) {
      addReceipt({
        amount: response.createdReceipt.amount,
        category: response.createdReceipt.category,
        date: new Date().toISOString().slice(0, 10),
        merchant: response.createdReceipt.merchant,
        summary: response.createdReceipt.summary,
        fileName: "voice-entry"
      });
    }
  };

  const generateResponse = (prompt: string) => {
    const lower = prompt.toLowerCase();
    if (lower.includes("spent")) {
      const merchantMatch = lower.match(/spent(?:\s₹?\s?)(\d+(?:\.\d+)?)(?:\son\s)(.*)/i);
      const amount = merchantMatch ? Number(merchantMatch[1]) : Math.round(Math.random() * 1000);
      const merchant = merchantMatch ? merchantMatch[2] : "Voice Expense";
      return {
        message: `Got it! I logged ₹${amount} for ${merchant}. Synced to analytics & receipts with smart category detection.`,
        voice: `Expense of rupees ${amount} added for ${merchant}.`,
        createdReceipt: {
          amount,
          merchant,
          category: "Voice Captured",
          summary: `Voice logged ₹${amount} for ${merchant}.`
        }
      };
    }

    if (lower.includes("top spending") || lower.includes("highest spend")) {
      return {
        message:
          "Food & Dining leads this week with ₹26,450. Want me to trigger an auto-budget correction?",
        voice: "Food and dining is your top category this week with twenty six thousand four hundred fifty rupees.",
        createdReceipt: undefined
      };
    }

    if (lower.includes("summary") || lower.includes("recap")) {
      return {
        message:
          "Here’s your AI digest: You saved 12%, travel tightened by 8%, and cashback worth ₹14,850 awaits redemption. PDF summary queued.",
        voice: "You saved twelve percent overall. Travel spending dropped eight percent. Cashback worth fourteen thousand eight hundred fifty rupees is waiting.",
        createdReceipt: undefined
      };
    }

    return {
      message:
        "Nexus AI is listening. Ask about budgets, cashbacks, settlements, or record new spends anytime.",
      voice: "I am ready for your next finance command.",
      createdReceipt: undefined
    };
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      handlePrompt(input);
      setInput("");
      return;
    }
    if (listening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
    setListening((prev) => !prev);
  };

  const handleSubmit = () => {
    handlePrompt(input);
    setInput("");
  };

  return (
    <section className="glass rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">AI Voice Copilot</h3>
          <p className="text-sm text-silver-200">
            Conversational finance intelligence with multilingual voice control and automation.
          </p>
        </div>
        <button
          onClick={toggleListening}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white transition ${
            listening ? "bg-rose-500/80" : "bg-gradient-card shadow-neon"
          }`}
        >
          <IconMicrophone className="h-5 w-5" />
          {listening ? "Listening..." : "Start Voice"}
        </button>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3 rounded-3xl bg-white/5 p-4">
          <IconWaveSine className="h-6 w-6 text-mint-400" />
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSubmit();
            }}
            className="flex-1 bg-transparent text-sm text-silver-100 focus:outline-none"
            placeholder="Ask your finance assistant..."
          />
          <button
            onClick={handleSubmit}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <IconSend className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-64 space-y-3 overflow-y-auto pr-2">
          <AnimatePresence initial={false}>
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex gap-3 ${
                  log.type === "assistant" ? "justify-start" : "justify-end"
                }`}
              >
                {log.type === "assistant" && (
                  <span className="mt-1 rounded-full bg-gradient-card p-2 text-white shadow-neon">
                    <IconSparkles className="h-4 w-4" />
                  </span>
                )}
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    log.type === "assistant"
                      ? "bg-white/10 text-silver-100"
                      : "bg-gradient-card text-white shadow-neon"
                  }`}
                >
                  {log.content}
                </div>
                {log.type === "user" && (
                  <span className="mt-1 rounded-full bg-white/10 p-2 text-white">
                    <IconMicrophone className="h-4 w-4" />
                  </span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
