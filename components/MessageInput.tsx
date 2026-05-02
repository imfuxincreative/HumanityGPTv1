"use client";

import { useMemo } from "react";
import { useRiskStore } from "@/store/useRiskStore";
import { findTriggerMatches } from "@/lib/analyzeRisk";
import type { Flag, Severity } from "@/types";

const severityHighlightStyles: Record<
  Severity,
  { background: string; borderBottom: string }
> = {
  critical: {
    background: "#ff2d5520",
    borderBottom: "2px solid #ff2d55",
  },
  high: {
    background: "#ff6b3520",
    borderBottom: "2px solid #ff6b35",
  },
  medium: {
    background: "#ffd60a20",
    borderBottom: "2px solid #ffd60a",
  },
};

function buildHighlightedHTML(message: string, flags: Flag[]): string {
  if (!message || flags.length === 0) return escapeHtml(message);

  // Build a list of match ranges using flexible matching
  const matches: { start: number; end: number; level: Severity }[] = [];

  for (const flag of flags) {
    const ranges = findTriggerMatches(message, flag.triggerWord);
    for (const range of ranges) {
      matches.push({ ...range, level: flag.level });
    }
  }

  // Sort by start position
  matches.sort((a, b) => a.start - b.start);

  // Remove overlapping matches — keep the higher severity one
  const severityRank: Record<Severity, number> = {
    critical: 3,
    high: 2,
    medium: 1,
  };
  const cleaned: typeof matches = [];
  for (const m of matches) {
    const last = cleaned[cleaned.length - 1];
    if (last && m.start < last.end) {
      // Overlap — keep higher severity
      if (severityRank[m.level] > severityRank[last.level]) {
        cleaned[cleaned.length - 1] = m;
      }
    } else {
      cleaned.push(m);
    }
  }

  // Build HTML
  let html = "";
  let cursor = 0;
  for (const m of cleaned) {
    if (m.start > cursor) {
      html += escapeHtml(message.slice(cursor, m.start));
    }
    const style = severityHighlightStyles[m.level];
    html += `<mark style="background:${style.background};border-bottom:${style.borderBottom};color:transparent;border-radius:2px;">${escapeHtml(message.slice(m.start, m.end))}</mark>`;
    cursor = m.end;
  }
  if (cursor < message.length) {
    html += escapeHtml(message.slice(cursor));
  }

  return html;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br/>");
}

export default function MessageInput() {
  const message = useRiskStore((s) => s.message);
  const setMessage = useRiskStore((s) => s.setMessage);
  const flags = useRiskStore((s) => s.flags);
  const score = useRiskStore((s) => s.score);

  const highlightedHTML = useMemo(
    () => buildHighlightedHTML(message, flags),
    [message, flags]
  );

  const borderColor =
    score >= 61
      ? "#ff2d5530"
      : score >= 21
        ? "#ff6b3530"
        : "#1a1a28";

  const sharedStyles: React.CSSProperties = {
    fontFamily: "Georgia, serif",
    fontSize: "15px",
    lineHeight: "1.7",
    padding: "16px",
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    overflowWrap: "break-word",
  };

  return (
    <div className="mb-4">
      {/* Label */}
      <p
        className="text-[10px] uppercase tracking-[3px] mb-2"
        style={{ color: "#4a4a60" }}
      >
        Drafting message
      </p>

      {/* Container */}
      <div
        className="relative rounded-lg"
        style={{
          minHeight: "140px",
          border: `1px solid ${borderColor}`,
          transition: "border-color 0.6s ease",
          background: "#0b0b16",
        }}
      >
        {/* Highlight Layer */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg"
          style={{
            ...sharedStyles,
            color: "transparent",
          }}
          dangerouslySetInnerHTML={{ __html: highlightedHTML }}
        />

        {/* Textarea */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your workplace message here…"
          className="absolute inset-0 w-full h-full rounded-lg resize-none"
          style={{
            ...sharedStyles,
            background: "transparent",
            color: "#e8e8e0",
            caretColor: "#c9a84c",
            zIndex: 1,
            border: "none",
            outline: "none",
            minHeight: "140px",
          }}
        />
      </div>
    </div>
  );
}
