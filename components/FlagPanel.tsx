"use client";

import { AnimatePresence } from "framer-motion";
import { useRiskStore } from "@/store/useRiskStore";
import FlagCard from "./FlagCard";

export default function FlagPanel() {
  const flags = useRiskStore((s) => s.flags);
  const visibleFlagIndices = useRiskStore((s) => s.visibleFlagIndices);

  return (
    <div className="mb-6">
      {visibleFlagIndices.length > 0 && (
        <p
          className="text-[10px] uppercase tracking-[3px] mb-3"
          style={{ color: "#4a4a60" }}
        >
          Risk Flags
        </p>
      )}

      <AnimatePresence>
        {visibleFlagIndices.map((flagIndex, i) => {
          const flag = flags[flagIndex];
          if (!flag) return null;
          return (
            <FlagCard
              key={`${flag.triggerWord}-${flagIndex}`}
              flag={flag}
              index={i}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
