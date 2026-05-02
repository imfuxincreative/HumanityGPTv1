"use client";

import { motion } from "framer-motion";
import type { Flag, Severity } from "@/types";

const severityColors: Record<Severity, string> = {
  critical: "#ff2d55",
  high: "#ff6b35",
  medium: "#ffd60a",
};

interface FlagCardProps {
  flag: Flag;
  index: number;
}

export default function FlagCard({ flag, index }: FlagCardProps) {
  const color = severityColors[flag.level];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-lg mb-2 overflow-hidden"
      style={{
        borderLeft: `3px solid ${color}`,
        background: `${color}14`,
        border: `1px solid ${color}40`,
        borderLeftWidth: "3px",
        borderLeftColor: color,
      }}
    >
      <div className="flex gap-3 p-3">
        {/* Type Badge */}
        <div className="flex-shrink-0 pt-0.5">
          <span
            className="inline-block text-[9px] uppercase tracking-widest px-2 py-0.5 rounded font-semibold"
            style={{
              background: `${color}20`,
              color: color,
              border: `1px solid ${color}30`,
            }}
          >
            {flag.type}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p
            className="text-sm font-bold mb-0.5"
            style={{ color, fontFamily: "Georgia, serif" }}
          >
            {flag.label}
          </p>
          <p
            className="text-xs leading-relaxed"
            style={{ color: "#4a4a60" }}
          >
            {flag.detail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
