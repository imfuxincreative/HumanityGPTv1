"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRiskStore } from "@/store/useRiskStore";

export default function AlertPopup() {
  const showAlert = useRiskStore((s) => s.showAlert);
  const closeAlert = useRiskStore((s) => s.closeAlert);
  const commitDecision = useRiskStore((s) => s.commitDecision);
  const score = useRiskStore((s) => s.score);
  const tone = useRiskStore((s) => s.tone);
  const flags = useRiskStore((s) => s.flags);
  const visibleFlagIndices = useRiskStore((s) => s.visibleFlagIndices);

  const handleRewrite = () => {
    closeAlert();
  };

  const handleSendAnyway = () => {
    commitDecision("sendAnyway");
    closeAlert();
  };

  return (
    <AnimatePresence>
      {showAlert && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ background: "rgba(8, 8, 16, 0.92)" }}
        >
          <motion.div
            className="w-full max-w-[480px] mx-4 rounded-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              background: "#0e0e1c",
              border: "1px solid #ff2d5530",
              padding: "24px",
            }}
          >
            {/* Header */}
            <p
              className="text-[10px] uppercase tracking-[3px] mb-3"
              style={{ color: "#ff2d55" }}
            >
              ⚠ Risk Detected
            </p>

            {/* Score */}
            <div className="mb-1">
              <span
                style={{
                  color: "#ff2d55",
                  fontFamily: "Georgia, serif",
                  fontSize: "48px",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {score}
              </span>
              <span
                className="text-sm ml-1"
                style={{ color: "#4a4a60" }}
              >
                / 100
              </span>
            </div>

            {/* Tone */}
            <p
              className="text-[10px] uppercase tracking-[2px] mb-5"
              style={{ color: "#ff2d55" }}
            >
              {tone}
            </p>

            {/* Flag Summary */}
            <div className="flex flex-wrap gap-2 mb-6">
              {visibleFlagIndices.map((i) => {
                const flag = flags[i];
                if (!flag) return null;
                return (
                  <span
                    key={`alert-flag-${i}`}
                    className="text-[10px] px-2 py-1 rounded"
                    style={{
                      background: "#ff2d5515",
                      color: "#ff2d55",
                      border: "1px solid #ff2d5525",
                    }}
                  >
                    {flag.label}
                  </span>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleRewrite}
                className="flex-1 rounded-lg py-3 text-xs uppercase tracking-[2px] transition-all duration-200"
                style={{
                  background: "transparent",
                  border: "1px solid #c9a84c",
                  color: "#c9a84c",
                  fontFamily: "Georgia, serif",
                  cursor: "pointer",
                }}
              >
                ✦ Rewrite Message
              </button>

              <button
                onClick={handleSendAnyway}
                className="flex-1 rounded-lg py-3 text-xs uppercase tracking-[2px] transition-all duration-200"
                style={{
                  background: "transparent",
                  border: "1px solid #ff2d55",
                  color: "#ff2d55",
                  fontFamily: "Georgia, serif",
                  cursor: "pointer",
                }}
              >
                ⚠ Send Anyway
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
