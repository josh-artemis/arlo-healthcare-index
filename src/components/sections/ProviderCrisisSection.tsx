"use client";

import { motion } from "framer-motion";
import StatCard from "../StatCard";
import BarChart from "../BarChart";
import AnimatedCounter from "../AnimatedCounter";
import { providerCrisisMetrics, burnoutStats } from "@/data/healthcare-metrics";

export default function ProviderCrisisSection() {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          The Workforce Collapse
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl">
          Canada&apos;s healthcare workforce is in crisis. Physicians are burning
          out, retiring early, and fewer medical graduates are choosing family
          medicine.
        </p>
      </motion.div>

      {/* Big number hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-10 border border-gray-100 text-center mb-12"
      >
        <p className="text-7xl md:text-8xl font-bold text-[#D17134] tracking-tight">
          <AnimatedCounter value={22823} displayValue="22,823" />
        </p>
        <p className="text-2xl font-semibold text-gray-900 mt-4">
          Family physician shortage
        </p>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto">
          The gap between the number of family doctors Canada needs and the
          number currently practicing
        </p>
        <p className="text-xs text-gray-400 mt-6">Source: Health Canada 2024</p>
      </motion.div>

      {/* Key stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {providerCrisisMetrics.slice(0, 3).map((stat, index) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            displayValue={stat.displayValue}
            label={stat.label}
            description={stat.description}
            source={stat.source}
            trend={stat.trend}
            delay={index * 0.1}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Burnout visualization */}
        <BarChart
          data={burnoutStats}
          xKey="label"
          yKey="value"
          title="Provider Burnout & Wellbeing"
          subtitle="Percentage of Canadian physicians affected"
          source="CMA Wellness Hub / OMA 2023"
          showLabels={true}
          unit="%"
          height={300}
        />

        {/* Retirement risk */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl p-6 border border-gray-100"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Retirement Risk
          </h3>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-600">
                  Ontario MDs planning to retire/reduce hours (5 years)
                </span>
                <span className="font-bold text-[#D17134]">52%</span>
              </div>
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "52%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-[#D17134] rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-600">
                  Med grads choosing family medicine
                </span>
                <span className="font-bold text-[#F9C510]">27.9%</span>
              </div>
              <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "27.9%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                  className="h-full bg-[#F9C510] rounded-full"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Down from 31.4% - fewer graduates entering primary care
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-2">
                Projected nurse shortage by 2030
              </p>
              <p className="text-3xl font-bold text-gray-900">100,000+</p>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-6">
            Sources: OMA Dec 2023, CFPC CaRMS, CNA
          </p>
        </motion.div>
      </div>

      {/* Impact callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#D17134] to-[#e8875a] rounded-2xl p-8 text-white"
      >
        <div className="max-w-3xl">
          <h3 className="text-2xl font-bold mb-4">The Vicious Cycle</h3>
          <p className="text-white/90 text-lg">
            Physician burnout leads to early retirement, which increases workload
            on remaining doctors, which causes more burnout. Meanwhile, fewer
            medical students are choosing family medicine, creating a shrinking
            pipeline of new primary care providers.
          </p>
          <div className="flex flex-wrap gap-6 mt-6">
            <div>
              <p className="text-3xl font-bold">74%</p>
              <p className="text-sm text-white/70">experienced harassment</p>
            </div>
            <div>
              <p className="text-3xl font-bold">46%</p>
              <p className="text-sm text-white/70">high burnout</p>
            </div>
            <div>
              <p className="text-3xl font-bold">52%</p>
              <p className="text-sm text-white/70">considering leaving</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
