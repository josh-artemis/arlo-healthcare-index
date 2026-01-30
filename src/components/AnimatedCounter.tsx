"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  displayValue: string;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  value,
  displayValue,
  duration = 2,
  suffix = "",
  prefix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);

      // Determine the target value based on displayValue format
      let targetValue = value;

      // If displayValue ends with M, B, or K, adjust accordingly
      if (displayValue.includes("M")) {
        targetValue = parseFloat(displayValue.replace(/[^0-9.]/g, ""));
      } else if (displayValue.includes("B")) {
        targetValue = parseFloat(displayValue.replace(/[^0-9.]/g, ""));
      } else if (displayValue.includes("%")) {
        targetValue = parseFloat(displayValue.replace(/[^0-9.]/g, ""));
      } else if (displayValue.includes("weeks")) {
        targetValue = parseFloat(displayValue.replace(/[^0-9.]/g, ""));
      } else {
        targetValue = parseFloat(displayValue.replace(/[^0-9.]/g, "")) || value;
      }

      const startTime = Date.now();
      const endTime = startTime + duration * 1000;

      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / (duration * 1000), 1);

        // Easing function (ease-out cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);

        setCount(targetValue * easeOut);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(targetValue);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value, displayValue, duration, hasAnimated]);

  // Format the displayed number based on the displayValue format
  const formatNumber = () => {
    if (displayValue.includes("M")) {
      return `${prefix}${count.toFixed(1)}M${suffix}`;
    } else if (displayValue.includes("B")) {
      return `${prefix}$${count.toFixed(1)}B${suffix}`;
    } else if (displayValue.includes("%")) {
      return `${prefix}${Math.round(count)}%${suffix}`;
    } else if (displayValue.includes("weeks")) {
      return `${prefix}${count.toFixed(1)}${suffix}`;
    } else if (displayValue.includes(",")) {
      return `${prefix}${Math.round(count).toLocaleString()}${suffix}`;
    } else {
      return decimals > 0
        ? `${prefix}${count.toFixed(decimals)}${suffix}`
        : `${prefix}${Math.round(count).toLocaleString()}${suffix}`;
    }
  };

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="tabular-nums"
    >
      {hasAnimated ? formatNumber() : "0"}
    </motion.span>
  );
}
