"use client";

import { motion } from "framer-motion";
import CanadaMap from "../CanadaMap";
import { provincialData, provincialComparison } from "@/data/healthcare-metrics";

export default function ProvincialMapSection() {
  // Sort provinces by wait time for the ranking
  const sortedProvinces = [...provincialData].sort(
    (a, b) => a.waitWeeks - b.waitWeeks
  );

  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Geographic Inequality
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl">
          Where you live in Canada dramatically affects your access to care.
          Provincial wait times vary by more than 3x.
        </p>
      </motion.div>

      {/* Comparison highlight */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-green-50 rounded-xl p-6 border border-green-100"
        >
          <p className="text-sm font-medium text-green-700 mb-2">
            Shortest Wait
          </p>
          <p className="text-4xl font-bold text-green-600 mb-2">
            {provincialComparison.fastest.weeks} weeks
          </p>
          <p className="text-lg font-semibold text-gray-900">
            {provincialComparison.fastest.province}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-[#D17134]/10 rounded-xl p-6 border border-[#D17134]/20"
        >
          <p className="text-sm font-medium text-[#D17134] mb-2">
            Longest Wait
          </p>
          <p className="text-4xl font-bold text-[#D17134] mb-2">
            {provincialComparison.slowest.weeks} weeks
          </p>
          <p className="text-lg font-semibold text-gray-900">
            {provincialComparison.slowest.province}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-gray-900 rounded-xl p-6 text-white"
        >
          <p className="text-sm font-medium text-gray-400 mb-2">The Gap</p>
          <p className="text-4xl font-bold text-white mb-2">
            {provincialComparison.gap.multiplier}
          </p>
          <p className="text-sm text-gray-300">
            {provincialComparison.gap.description}
          </p>
        </motion.div>
      </div>

      {/* Interactive map */}
      <div className="mb-12">
        <CanadaMap />
      </div>

      {/* Provincial ranking table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl border border-gray-100 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">
            Provincial Wait Time Rankings
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Median wait from GP referral to treatment, 2025
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Province
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wait Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Without Doctor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Per Capita Spending
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedProvinces.map((province, index) => (
                <motion.tr
                  key={province.code}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                        index === 0
                          ? "bg-green-100 text-green-700"
                          : index === sortedProvinces.length - 1
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-medium text-gray-900">
                      {province.name}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`font-semibold ${
                        province.waitWeeks < 25
                          ? "text-green-600"
                          : province.waitWeeks > 45
                          ? "text-[#D17134]"
                          : "text-amber-600"
                      }`}
                    >
                      {province.waitWeeks} weeks
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {province.withoutDoctor}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    ${province.perCapitaSpending.toLocaleString()}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500">
            Source: Fraser Institute, Waiting Your Turn 2025; CIHI Health
            Expenditure Data
          </p>
        </div>
      </motion.div>
    </section>
  );
}
