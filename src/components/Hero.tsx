"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

export default function Hero() {
  return (
    <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6">
            The State of
            <br />
            <span className="text-[#D17134]">Canadian Healthcare</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            <span className="font-semibold text-gray-900">5.9 million Canadians</span>{" "}
            don&apos;t have a family doctor.
            <br className="hidden sm:block" />
            Here&apos;s the full picture.
          </p>
        </motion.div>

        {/* Hero stat - the big number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <div className="inline-block bg-white rounded-2xl shadow-lg px-12 py-10 border border-gray-100">
            <div className="text-7xl sm:text-8xl md:text-9xl font-bold text-[#D17134] tracking-tight">
              <AnimatedCounter value={28.6} displayValue="28.6" />
            </div>
            <p className="text-xl md:text-2xl font-medium text-gray-700 mt-2">
              weeks median wait time
            </p>
            <p className="text-sm text-gray-500 mt-2">
              From GP referral to specialist treatment
            </p>
            <p className="text-xs text-gray-400 mt-4">
              Source: Fraser Institute, Waiting Your Turn 2025
            </p>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center"
        >
          <p className="text-sm text-gray-500 mb-2">Explore the data</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="inline-block"
          >
            <svg
              className="w-6 h-6 text-[#D17134]"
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
