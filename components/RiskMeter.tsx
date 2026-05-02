"use client";

import { useRiskStore } from "@/store/useRiskStore";
import type { Tone } from "@/types";

const tonePercentMap: Record<Tone, number> = {
  NEUTRAL: 8,
  ELEVATED: 46,
  "HIGH RISK": 74,
  CRITICAL: 96,
};

function getScoreColor(score: number): string {
  if (score <= 20) return "#30d158";
  if (score <= 40) return "#ffd60a";
  if (score <= 70) return "#ff6b35";
  return "#ff2d55";
}

function getToneColor(tone: Tone): string {
  switch (tone) {
    case "NEUTRAL":
      return "#30d158";
    case "ELEVATED":
      return "#ffd60a";
    case "HIGH RISK":
      return "#ff6b35";
    case "CRITICAL":
      return "#ff2d55";
  }
}

export default function RiskMeter() {
  const score = useRiskStore((s) => s.score);
  const tone = useRiskStore((s) => s.tone);

  const scoreColor = getScoreColor(score);
  const toneColor = getToneColor(tone);
  const tonePercent = tonePercentMap[tone];

  // SVG arc calculation
  // Arc from bottom-left to bottom-right, semicircle
  const cx = 45;
  const cy = 48;
  const r = 36;

  // Arc path: from left (9, 48) to right (81, 48) via top
  const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  // Total arc length (half circumference)
  const arcLength = Math.PI * r;

  // How much to fill
  const fillRatio = Math.min(score / 100, 1);
  const dashOffset = arcLength * (1 - fillRatio);

  return (
    <div className="flex flex-col items-center mb-4">
      {/* SVG Arc Gauge */}
      <div className="relative" style={{ width: 90, height: 56 }}>
        <svg
          width="90"
          height="56"
          viewBox="0 0 90 56"
          fill="none"
        >
          {/* Track */}
          <path
            d={arcPath}
            stroke="#161625"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Score Fill */}
          <path
            d={arcPath}
            stroke={scoreColor}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={arcLength}
            strokeDashoffset={dashOffset}
            style={{
              transition:
                "stroke-dashoffset 0.7s cubic-bezier(.4,0,.2,1), stroke 0.3s ease",
            }}
          />
        </svg>

        {/* Score Number */}
        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{ paddingBottom: "2px" }}
        >
          <span
            style={{
              color: scoreColor,
              fontFamily: "Georgia, serif",
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1,
              transition: "color 0.3s ease",
            }}
          >
            {score}
          </span>
        </div>
      </div>

      {/* Tone Label below arc */}
      <p
        className="mt-1 text-center"
        style={{
          color: toneColor,
          fontSize: "9px",
          letterSpacing: "3px",
          textTransform: "uppercase",
          fontFamily: "Georgia, serif",
          transition: "color 0.3s ease",
        }}
      >
        {tone}
      </p>

      {/* Tone Bar */}
      <div className="w-full mt-3 px-1">
        <div className="flex items-center justify-between mb-1">
          <span
            className="text-[9px] uppercase tracking-[2px]"
            style={{ color: "#4a4a60" }}
          >
            Tone
          </span>
          <span
            className="text-[9px] uppercase tracking-[2px]"
            style={{
              color: toneColor,
              transition: "color 0.3s ease",
            }}
          >
            {tone}
          </span>
        </div>
        <div
          className="w-full rounded-full overflow-hidden"
          style={{ height: "3px", background: "#161625" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${tonePercent}%`,
              background: toneColor,
              transition: "width 0.7s cubic-bezier(.4,0,.2,1), background 0.3s ease",
            }}
          />
        </div>
      </div>
    </div>
  );
}
