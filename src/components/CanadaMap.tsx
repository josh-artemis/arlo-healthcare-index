"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { provincialData } from "@/data/healthcare-metrics";

interface TooltipData {
  name: string;
  waitWeeks: number;
  withoutDoctor: number;
  x: number;
  y: number;
}

// Province path data for SVG Canada map
const provincePaths: Record<string, string> = {
  BC: "M45,120 L45,280 L120,280 L140,260 L130,200 L100,180 L90,120 Z",
  AB: "M120,140 L120,280 L180,280 L180,140 Z",
  SK: "M180,140 L180,280 L240,280 L240,140 Z",
  MB: "M240,140 L240,280 L300,280 L300,200 L280,140 Z",
  ON: "M300,200 L280,280 L380,320 L420,280 L400,220 L340,180 Z",
  QC: "M380,100 L340,180 L400,220 L420,280 L500,280 L520,200 L480,120 L420,100 Z",
  NB: "M520,240 L500,280 L540,300 L560,260 Z",
  NS: "M540,280 L520,320 L580,340 L600,300 L560,260 Z",
  PE: "M560,250 L550,270 L580,270 L570,250 Z",
  NL: "M520,100 L480,180 L540,220 L600,180 L580,100 Z",
  YT: "M45,20 L45,120 L90,120 L100,80 L80,20 Z",
  NT: "M100,20 L90,120 L180,140 L240,140 L280,100 L240,20 Z",
  NU: "M280,20 L240,100 L300,140 L340,180 L380,100 L420,100 L480,60 L440,20 Z",
};

// Get color based on wait times
const getWaitTimeColor = (weeks: number): string => {
  if (weeks < 20) return "#10b981"; // Green - best
  if (weeks < 30) return "#F9C510"; // Yellow - moderate
  if (weeks < 45) return "#f97316"; // Orange - concerning
  return "#D17134"; // Arlo orange - worst
};

export default function CanadaMap() {
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  const handleMouseEnter = (
    e: React.MouseEvent<SVGPathElement>,
    provinceCode: string
  ) => {
    const province = provincialData.find((p) => p.code === provinceCode);
    if (province) {
      const rect = e.currentTarget.getBoundingClientRect();
      const parentRect = e.currentTarget.parentElement?.getBoundingClientRect();
      setTooltip({
        name: province.name,
        waitWeeks: province.waitWeeks,
        withoutDoctor: province.withoutDoctor,
        x: rect.left - (parentRect?.left || 0) + rect.width / 2,
        y: rect.top - (parentRect?.top || 0),
      });
    }
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const handleClick = (provinceCode: string) => {
    setSelectedProvince(selectedProvince === provinceCode ? null : provinceCode);
  };

  const selectedProvinceData = selectedProvince
    ? provincialData.find((p) => p.code === selectedProvince)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl p-6 border border-gray-100"
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900">
          Wait Times by Province
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Click on a province to see details
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Map */}
        <div className="relative flex-1">
          <svg
            viewBox="0 0 650 380"
            className="w-full h-auto"
            style={{ maxHeight: "400px" }}
          >
            {Object.entries(provincePaths).map(([code, path]) => {
              const province = provincialData.find((p) => p.code === code);
              const waitWeeks = province?.waitWeeks || 30;
              const isSelected = selectedProvince === code;

              return (
                <motion.path
                  key={code}
                  d={path}
                  fill={getWaitTimeColor(waitWeeks)}
                  stroke={isSelected ? "#000" : "#fff"}
                  strokeWidth={isSelected ? 2 : 1}
                  className="cursor-pointer transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  onMouseEnter={(e) => handleMouseEnter(e, code)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleClick(code)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * Object.keys(provincePaths).indexOf(code) }}
                />
              );
            })}

            {/* Province labels */}
            {Object.entries(provincePaths).map(([code]) => {
              // Approximate center positions for labels
              const labelPositions: Record<string, { x: number; y: number }> = {
                BC: { x: 82, y: 200 },
                AB: { x: 150, y: 210 },
                SK: { x: 210, y: 210 },
                MB: { x: 270, y: 210 },
                ON: { x: 360, y: 260 },
                QC: { x: 450, y: 180 },
                NB: { x: 535, y: 270 },
                NS: { x: 560, y: 310 },
                PE: { x: 565, y: 260 },
                NL: { x: 545, y: 150 },
                YT: { x: 65, y: 70 },
                NT: { x: 175, y: 80 },
                NU: { x: 370, y: 70 },
              };
              const pos = labelPositions[code];
              if (!pos) return null;

              return (
                <text
                  key={`label-${code}`}
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  className="text-xs font-medium pointer-events-none"
                  fill="#fff"
                  style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}
                >
                  {code}
                </text>
              );
            })}
          </svg>

          {/* Tooltip */}
          {tooltip && (
            <div
              className="map-tooltip absolute transform -translate-x-1/2 -translate-y-full"
              style={{ left: tooltip.x, top: tooltip.y - 10 }}
            >
              <p className="font-semibold text-gray-900">{tooltip.name}</p>
              <p className="text-[#D17134] font-bold">{tooltip.waitWeeks} weeks</p>
              <p className="text-sm text-gray-500">
                {tooltip.withoutDoctor}% without doctor
              </p>
            </div>
          )}
        </div>

        {/* Legend and details */}
        <div className="lg:w-64 space-y-6">
          {/* Color legend */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Wait Time Legend</p>
            <div className="space-y-1">
              {[
                { color: "#10b981", label: "Under 20 weeks" },
                { color: "#F9C510", label: "20-30 weeks" },
                { color: "#f97316", label: "30-45 weeks" },
                { color: "#D17134", label: "Over 45 weeks" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-sm text-gray-600">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected province details */}
          {selectedProvinceData && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gray-50 rounded-lg"
            >
              <h4 className="font-semibold text-gray-900">
                {selectedProvinceData.name}
              </h4>
              <div className="mt-3 space-y-2">
                <div>
                  <p className="text-sm text-gray-500">Wait Time</p>
                  <p className="text-2xl font-bold text-[#D17134]">
                    {selectedProvinceData.waitWeeks} weeks
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Without Family Doctor</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedProvinceData.withoutDoctor}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Per Capita Spending</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ${selectedProvinceData.perCapitaSpending.toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Key insight */}
          <div className="p-4 bg-[#D17134]/10 rounded-lg border border-[#D17134]/20">
            <p className="text-sm font-medium text-[#D17134]">Key Insight</p>
            <p className="text-sm text-gray-700 mt-1">
              New Brunswick has the longest wait times at{" "}
              <span className="font-bold">60.9 weeks</span> - more than 3x longer
              than Ontario&apos;s 19.2 weeks.
            </p>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-6">
        Source: Fraser Institute, Waiting Your Turn 2025
      </p>
    </motion.div>
  );
}
