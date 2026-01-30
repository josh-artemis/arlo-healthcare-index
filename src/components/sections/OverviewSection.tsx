"use client";

import { motion } from "framer-motion";
import StatCard from "../StatCard";
import { heroStats } from "@/data/healthcare-metrics";

export default function OverviewSection() {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          The Big Picture
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl">
          Canada&apos;s healthcare system is facing unprecedented challenges.
          These numbers tell the story of a system under strain.
        </p>
      </motion.div>

      {/* Main stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {heroStats.map((stat, index) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            displayValue={stat.displayValue}
            label={stat.label}
            description={stat.description}
            source={stat.source}
            highlight={index === 0}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Narrative cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-8 border border-gray-100"
        >
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            The System is Breaking
          </h3>
          <p className="text-gray-600">
            Wait times have nearly tripled since 1993. What was once a 9-week wait
            has ballooned to nearly 29 weeks today. Canadians are waiting longer
            than ever for essential care.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-8 border border-gray-100"
        >
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Parents are Struggling
          </h3>
          <p className="text-gray-600">
            Only 27% of Canadians can get a same-day appointment when sick. For
            parents with young children, this means long ER waits or going without
            care entirely.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl p-8 border border-gray-100"
        >
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Geographic Inequality
          </h3>
          <p className="text-gray-600">
            Where you live determines your care. New Brunswick&apos;s 60.9-week
            wait is more than 3x longer than Ontario&apos;s 19.2 weeks. Canadians
            deserve equal access regardless of their postal code.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="bg-[#D17134] rounded-xl p-8 text-white"
        >
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Innovation is Coming
          </h3>
          <p className="text-white/90">
            The telehealth market is projected to grow from $4.9B to $17.1B by
            2030. Virtual care can help bridge the gap, getting Canadians the care
            they need, when they need it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
