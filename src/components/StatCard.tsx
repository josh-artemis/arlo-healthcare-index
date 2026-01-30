"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

interface StatCardProps {
  value: number;
  displayValue: string;
  label: string;
  description?: string;
  source?: string;
  trend?: "up" | "down" | "stable";
  highlight?: boolean;
  delay?: number;
}

export default function StatCard({
  value,
  displayValue,
  label,
  description,
  source,
  trend,
  highlight = false,
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={`stat-card p-6 rounded-xl ${
        highlight
          ? "bg-[#D17134] text-white"
          : "bg-white border border-gray-100"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p
            className={`text-4xl md:text-5xl font-bold tracking-tight ${
              highlight ? "text-white" : "text-[#D17134]"
            }`}
          >
            <AnimatedCounter value={value} displayValue={displayValue} />
          </p>
          <p
            className={`text-sm font-medium ${
              highlight ? "text-white/90" : "text-gray-900"
            }`}
          >
            {label}
          </p>
          {description && (
            <p
              className={`text-sm ${
                highlight ? "text-white/70" : "text-gray-500"
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {trend && (
          <div
            className={`flex items-center gap-1 text-sm ${
              trend === "down"
                ? "text-red-500"
                : trend === "up"
                ? "text-green-500"
                : "text-gray-500"
            }`}
          >
            {trend === "down" && (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            )}
            {trend === "up" && (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            )}
          </div>
        )}
      </div>

      {source && (
        <p
          className={`mt-4 text-xs ${
            highlight ? "text-white/60" : "text-gray-400"
          }`}
        >
          Source: {source}
        </p>
      )}
    </motion.div>
  );
}
