"use client";

import { motion } from "framer-motion";
import StatCard from "../StatCard";
import BarChart from "../BarChart";
import LineChart from "../LineChart";
import {
  waitTimesMetrics,
  specialtyWaitTimes,
  waitTimeTrends,
} from "@/data/healthcare-metrics";

export default function WaitTimesSection() {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          The Access Crisis
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl">
          Canadian wait times have reached historic highs. From GP referral to
          specialist treatment, Canadians are waiting longer than ever for
          essential care.
        </p>
      </motion.div>

      {/* Key stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {waitTimesMetrics.map((stat, index) => (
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

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Wait time trends over time */}
        <LineChart
          data={waitTimeTrends}
          xKey="year"
          yKey="weeks"
          title="Wait Times Over Time"
          subtitle="Median wait from GP referral to treatment (weeks)"
          source="Fraser Institute, 1993-2025"
          unit=" weeks"
          showArea={true}
          height={350}
        />

        {/* Specialty wait times */}
        <BarChart
          data={specialtyWaitTimes}
          xKey="specialty"
          yKey="weeks"
          title="Wait Times by Specialty"
          subtitle="Weeks from referral to treatment"
          source="Fraser Institute 2025"
          horizontal={true}
          showLabels={true}
          unit=" wks"
          height={350}
        />
      </div>

      {/* Highlight stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl p-6 border border-gray-100"
        >
          <p className="text-sm font-medium text-gray-500 mb-2">
            Same-Day Access
          </p>
          <p className="text-4xl font-bold text-[#D17134] mb-2">Only 27%</p>
          <p className="text-sm text-gray-600">
            of Canadians can get a same-day appointment when sick
          </p>
          <p className="text-xs text-gray-400 mt-4">
            Source: CIHI Taking the Pulse 2025
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 border border-gray-100"
        >
          <p className="text-sm font-medium text-gray-500 mb-2">
            Longest Wait
          </p>
          <p className="text-4xl font-bold text-[#D17134] mb-2">52+ weeks</p>
          <p className="text-sm text-gray-600">
            for orthopedic surgery - that&apos;s a full year
          </p>
          <p className="text-xs text-gray-400 mt-4">
            Source: Fraser Institute 2025
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-[#D17134] rounded-xl p-6 text-white"
        >
          <p className="text-sm font-medium text-white/80 mb-2">
            ER Diversion Opportunity
          </p>
          <p className="text-4xl font-bold text-white mb-2">2.4M</p>
          <p className="text-sm text-white/90">
            ER visits annually (15%) could be managed in primary care
          </p>
          <p className="text-xs text-white/60 mt-4">Source: CIHI</p>
        </motion.div>
      </div>
    </section>
  );
}
