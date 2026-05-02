"use client";

import { useRiskStore } from "@/store/useRiskStore";

export default function SendButton() {
  const message = useRiskStore((s) => s.message);
  const score = useRiskStore((s) => s.score);
  const openAlert = useRiskStore((s) => s.openAlert);
  const commitDecision = useRiskStore((s) => s.commitDecision);

  const isEmpty = message.trim().length === 0;
  const isHighRisk = score >= 30;

  const borderColor = isHighRisk ? "#ff2d55" : "#c9a84c";
  const textColor = isHighRisk ? "#ff2d55" : "#c9a84c";

  const handleClick = () => {
    if (isEmpty) return;
    if (isHighRisk) {
      openAlert();
    } else {
      commitDecision("sendAnyway");
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isEmpty}
      className="w-full rounded-lg py-3 uppercase tracking-[3px] text-sm transition-all duration-300"
      style={{
        background: "transparent",
        border: `1px solid ${isEmpty ? "#1a1a28" : borderColor}`,
        color: isEmpty ? "#4a4a60" : textColor,
        fontFamily: "Georgia, serif",
        cursor: isEmpty ? "not-allowed" : "pointer",
        opacity: isEmpty ? 0.4 : 1,
        letterSpacing: "3px",
      }}
    >
      Send / Proceed →
    </button>
  );
}
