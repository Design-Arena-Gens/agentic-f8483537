"use client";

import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  ArcElement,
  Tooltip,
  BarElement
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import { spendingByCategory, spendingByTime } from "@/lib/data";
import { useMemo } from "react";
import { motion } from "framer-motion";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export function SpendCharts() {
  const barData = useMemo(
    () => ({
      labels: spendingByTime.map((item) => item.month),
      datasets: [
        {
          label: "₹ Spend",
          data: spendingByTime.map((item) => item.amount),
          backgroundColor: spendingByTime.map(
            (_, idx) =>
              `rgba(${0 + idx * 10}, ${155 + idx * 8}, ${220 - idx * 5}, 0.6)`
          ),
          borderRadius: 14,
          borderSkipped: false
        }
      ]
    }),
    []
  );

  const pieData = useMemo(
    () => ({
      labels: spendingByCategory.map((item) => item.category),
      datasets: [
        {
          data: spendingByCategory.map((item) => item.amount),
          backgroundColor: [
            "rgba(0,188,212,0.85)",
            "rgba(59,130,246,0.85)",
            "rgba(45,212,191,0.85)",
            "rgba(148,163,184,0.85)",
            "rgba(129,140,248,0.85)",
            "rgba(22,101,216,0.85)"
          ],
          borderWidth: 2,
          borderColor: "rgba(255,255,255,0.1)",
          hoverOffset: 16
        }
      ]
    }),
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass grid gap-6 rounded-3xl p-6 lg:grid-cols-2"
    >
      <div className="space-y-4">
        <header>
          <h3 className="text-lg font-semibold text-white">Trendline: Time Series</h3>
          <p className="text-sm text-silver-200">
            AI detects an upward drift; recommended spend guardrails applied from July.
          </p>
        </header>
        <Bar
          data={barData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                backgroundColor: "rgba(10,25,45,0.7)",
                borderWidth: 1,
                borderColor: "rgba(59,130,246,0.5)",
                titleColor: "#f8fafc",
                bodyColor: "#e2e8f0",
                padding: 12
              }
            },
            scales: {
              x: {
                grid: {
                  display: false
                },
                ticks: { color: "#cbd5f5" }
              },
              y: {
                grid: {
                  color: "rgba(255,255,255,0.05)"
                },
                ticks: {
                  color: "#cbd5f5",
                  callback: (value) => `₹${value}`
                }
              }
            }
          }}
          height={320}
        />
      </div>

      <div className="space-y-4">
        <header>
          <h3 className="text-lg font-semibold text-white">Category Spread</h3>
          <p className="text-sm text-silver-200">
            Generative clustering groups micro categories into macro segments with AI labels.
          </p>
        </header>
        <Pie
          data={pieData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  color: "#e2e8f0",
                  padding: 16,
                  font: { size: 12 }
                }
              },
              tooltip: {
                backgroundColor: "rgba(10,25,45,0.7)",
                borderWidth: 1,
                borderColor: "rgba(59,130,246,0.5)",
                titleColor: "#f8fafc",
                bodyColor: "#e2e8f0",
                padding: 12,
                callbacks: {
                  label: (context) =>
                    ` ${context.label}: ₹${context.formattedValue?.toLocaleString?.()}`
                }
              }
            }
          }}
        />
      </div>
    </motion.section>
  );
}
