"use client";

import { motion } from "framer-motion";
import type { AuditEntry as AuditEntryType } from "@/types";

interface AuditEntryProps {
  entry: AuditEntryType;
  isLatest: boolean;
}

export default function AuditEntry({ entry, isLatest }: AuditEntryProps) {
  const isRewrite = entry.decision === "rewrite";
  const decisionColor = isRewrite ? "#30d158" : "#ff2d55";
  const roleColor = entry.role === "MANAGER" ? "#c9a84c" : "#5e8fff";

  const timestamp = new Date(entry.timestamp);
  const timeStr = timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const Wrapper = isLatest ? motion.div : "div";
  const animProps = isLatest
    ? {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
      }
    : {};

  return (
    <Wrapper
      {...animProps}
      className="flex gap-3 rounded-lg p-3 mb-2"
      style={{
        background: "#0b0b16",
        borderLeft: `3px solid ${decisionColor}`,
        border: `1px solid #1a1a28`,
        borderLeftWidth: "3px",
        borderLeftColor: decisionColor,
      }}
    >
      {/* Left — Role/Name/Time */}
      <div
        className="flex-shrink-0 flex flex-col items-start"
        style={{ width: "80px" }}
      >
        <span
          className="flex items-center gap-1 text-[9px] uppercase tracking-[1px] font-semibold mb-1"
          style={{ color: roleColor }}
        >
          <span
            className="inline-block rounded-full"
            style={{
              width: "5px",
              height: "5px",
              background: roleColor,
            }}
          />
          {entry.role}
        </span>
        <span
          className="text-[10px] mb-0.5"
          style={{ color: "#4a4a60" }}
        >
          {entry.name}
        </span>
        <span className="text-[9px]" style={{ color: "#4a4a6060" }}>
          {timeStr}
        </span>
      </div>

      {/* Middle — Preview + Flag Pills */}
      <div className="flex-1 min-w-0">
        <p
          className="text-xs italic mb-2 truncate"
          style={{ color: "#4a4a60" }}
        >
          &ldquo;{entry.preview}&rdquo;
        </p>
        <div className="flex flex-wrap gap-1">
          <span
            className="text-[9px] px-2 py-0.5 rounded"
            style={{
              background: "#1a1a28",
              color: "#e8e8e0",
            }}
          >
            Risk {entry.score}/100
          </span>
          {entry.flagLabels.slice(0, 2).map((label, i) => (
            <span
              key={`${entry.id}-flag-${i}`}
              className="text-[9px] px-2 py-0.5 rounded"
              style={{
                background: "#ff2d5515",
                color: "#ff2d55",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Right — Decision */}
      <div className="flex-shrink-0 flex items-start">
        <span
          className="text-[9px] uppercase tracking-[1px]"
          style={{ color: decisionColor }}
        >
          {isRewrite ? "✓ Rewrote" : "⚠ Sent anyway"}
        </span>
      </div>
    </Wrapper>
  );
}
