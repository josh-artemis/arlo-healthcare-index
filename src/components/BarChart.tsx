"use client";

import { motion } from "framer-motion";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

interface BarChartProps {
  data: Array<{
    [key: string]: string | number;
  }>;
  xKey: string;
  yKey: string;
  title?: string;
  subtitle?: string;
  source?: string;
  color?: string;
  horizontal?: boolean;
  showLabels?: boolean;
  height?: number;
  unit?: string;
}

export default function BarChart({
  data,
  xKey,
  yKey,
  title,
  subtitle,
  source,
  color = "#D17134",
  horizontal = false,
  showLabels = false,
  height = 400,
  unit = "",
}: BarChartProps) {
  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="font-medium text-gray-900">{label}</p>
          <p className="text-[#D17134] font-bold">
            {payload[0].value}
            {unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl p-6 border border-gray-100"
    >
      {title && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
      )}

      <ResponsiveContainer width="100%" height={height}>
        {horizontal ? (
          <RechartsBarChart
            data={data}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 100, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
            <XAxis type="number" tick={{ fontSize: 12, fill: "#6b7280" }} />
            <YAxis
              type="category"
              dataKey={xKey}
              tick={{ fontSize: 12, fill: "#374151" }}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey={yKey} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={typeof entry.color === 'string' ? entry.color : color}
                />
              ))}
              {showLabels && (
                <LabelList
                  dataKey={yKey}
                  position="right"
                  formatter={(value) => `${value}${unit}`}
                  style={{ fontSize: 12, fill: "#374151" }}
                />
              )}
            </Bar>
          </RechartsBarChart>
        ) : (
          <RechartsBarChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 30 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12, fill: "#6b7280" }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey={yKey} radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={typeof entry.color === 'string' ? entry.color : color}
                />
              ))}
              {showLabels && (
                <LabelList
                  dataKey={yKey}
                  position="top"
                  formatter={(value) => `${value}${unit}`}
                  style={{ fontSize: 11, fill: "#374151" }}
                />
              )}
            </Bar>
          </RechartsBarChart>
        )}
      </ResponsiveContainer>

      {source && (
        <p className="text-xs text-gray-400 mt-4">Source: {source}</p>
      )}
    </motion.div>
  );
}
