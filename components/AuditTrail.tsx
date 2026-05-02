"use client";

import { AnimatePresence } from "framer-motion";
import { useRiskStore } from "@/store/useRiskStore";
import AuditEntry from "./AuditEntry";

export default function AuditTrail() {
  const auditLog = useRiskStore((s) => s.auditLog);

  return (
    <div className="flex flex-col">
      <p
        className="text-[10px] uppercase tracking-[3px] mb-3"
        style={{ color: "#4a4a60" }}
      >
        Decision History
      </p>

      <div
        className="flex-1 overflow-y-auto"
        style={{ maxHeight: "calc(100vh - 400px)" }}
      >
        {auditLog.length === 0 ? (
          <p className="text-xs italic" style={{ color: "#4a4a6060" }}>
            No decisions recorded yet.
          </p>
        ) : (
          <AnimatePresence>
            {auditLog.map((entry, i) => (
              <AuditEntry
                key={entry.id}
                entry={entry}
                isLatest={i === 0}
              />
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
