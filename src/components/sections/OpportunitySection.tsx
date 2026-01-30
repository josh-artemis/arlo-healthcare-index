"use client";

import { motion } from "framer-motion";
import StatCard from "../StatCard";
import LineChart from "../LineChart";
import AnimatedCounter from "../AnimatedCounter";
import {
  opportunityMetrics,
  marketGrowthData,
  erVisitBreakdown,
} from "@/data/healthcare-metrics";

export default function OpportunitySection() {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          The Opportunity
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl">
          Despite the challenges, there&apos;s a massive opportunity to transform
          Canadian healthcare through technology and innovation.
        </p>
      </motion.div>

      {/* Market growth hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#D17134] to-[#e8875a] rounded-2xl p-10 text-white mb-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-medium text-white/70 mb-2">
              Canadian Telehealth Market
            </p>
            <div className="flex items-end gap-4">
              <div>
                <p className="text-5xl md:text-6xl font-bold tracking-tight">
                  <AnimatedCounter value={4.9} displayValue="$4.9B" prefix="$" />B
                </p>
                <p className="text-white/70">2023</p>
              </div>
              <div className="text-3xl pb-2">→</div>
              <div>
                <p className="text-5xl md:text-6xl font-bold tracking-tight">
                  <AnimatedCounter value={17.1} displayValue="$17.1B" prefix="$" />B
                </p>
                <p className="text-white/70">2030</p>
              </div>
            </div>
            <p className="mt-4 text-white/80">
              <span className="text-2xl font-bold text-white">19.6%</span> CAGR
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-6">
            <p className="text-white/80 mb-4">
              The telehealth market is projected to more than triple by 2030,
              creating massive opportunities for innovation in healthcare
              delivery.
            </p>
            <p className="text-xs text-white/60">
              Source: Grand View Research
            </p>
          </div>
        </div>
      </motion.div>

      {/* Key opportunity stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {opportunityMetrics.map((stat, index) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            displayValue={stat.displayValue}
            label={stat.label}
            description={stat.description}
            source={stat.source}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Market growth chart */}
        <LineChart
          data={marketGrowthData}
          xKey="year"
          yKey="value"
          title="Telehealth Market Growth"
          subtitle="Canadian market size projection ($ billions)"
          source="Grand View Research"
          unit="B"
          showArea={true}
          height={350}
        />

        {/* ER diversion opportunity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl p-6 border border-gray-100"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            ER Diversion Opportunity
          </h3>
          <p className="text-sm text-gray-500 mb-6">
            Of 16.1M annual ER visits, many could be handled differently
          </p>

          <div className="space-y-6">
            {erVisitBreakdown.map((item, index) => (
              <div key={item.category}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-700">{item.category}</span>
                  <span className="font-semibold" style={{ color: item.color }}>
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: index * 0.2 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {item.visits.toLocaleString()} visits annually
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-6">Source: CIHI</p>
        </motion.div>
      </div>

      {/* Virtual care adoption */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl p-8 border border-gray-100 mb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Virtual Care is Here to Stay
            </h3>
            <p className="text-gray-600 mb-6">
              The pandemic accelerated virtual care adoption, and Canadians have
              embraced it. 40% of healthcare visits are now conducted virtually,
              demonstrating strong demand for accessible, convenient care.
            </p>
            <div className="flex gap-6">
              <div>
                <p className="text-4xl font-bold text-[#D17134]">40%</p>
                <p className="text-sm text-gray-500">virtual care adoption</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-[#F9C510]">9%</p>
                <p className="text-sm text-gray-500">ER visits could be virtual</p>
              </div>
            </div>
          </div>
          <div className="bg-[#f4f2ed] rounded-xl p-6">
            <div className="relative h-48">
              <div className="absolute inset-0 flex items-end justify-center gap-8">
                <div className="text-center">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "40%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-16 bg-gray-300 rounded-t-lg mx-auto"
                  />
                  <p className="text-sm text-gray-600 mt-2">Pre-pandemic</p>
                  <p className="text-lg font-bold text-gray-400">~5%</p>
                </div>
                <div className="text-center">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="w-16 bg-[#D17134] rounded-t-lg mx-auto"
                  />
                  <p className="text-sm text-gray-600 mt-2">Today</p>
                  <p className="text-lg font-bold text-[#D17134]">40%</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">
              Virtual care adoption rate
            </p>
          </div>
        </div>
      </motion.div>

      {/* CTA - Why Arlo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gray-900 rounded-2xl p-10 text-white text-center"
      >
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          This is why we built Arlo
        </h3>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
          Canadian families deserve instant access to healthcare. Arlo connects
          parents with healthcare providers in under 5 minutes, taking the wait
          out of healthcare.
        </p>
        <a
          href="https://arlohealth.ca"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#D17134] hover:bg-[#b8632e] text-white px-8 py-4 rounded-full font-semibold transition-colors"
        >
          Learn about Arlo Health
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
