"use client";

import { useEffect, useRef } from "react";
import { useRiskStore } from "@/store/useRiskStore";
import { useDebounce } from "@/hooks/useDebounce";
import type { AnalyzeResponse } from "@/types";

import IdentityGate from "@/components/IdentityGate";
import MessageInput from "@/components/MessageInput";
import FlagPanel from "@/components/FlagPanel";
import RiskMeter from "@/components/RiskMeter";
import SendButton from "@/components/SendButton";
import AlertPopup from "@/components/AlertPopup";
import AuditTrail from "@/components/AuditTrail";

export default function HomePage() {
  const identity = useRiskStore((s) => s.identity);
  const message = useRiskStore((s) => s.message);
  const setAnalysis = useRiskStore((s) => s.setAnalysis);
  const revealFlagsProgressively = useRiskStore(
    (s) => s.revealFlagsProgressively
  );

  const debouncedMessage = useDebounce(message, 600);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Cancel any in-flight request
    if (abortRef.current) {
      abortRef.current.abort();
    }

    if (!debouncedMessage.trim()) {
      setAnalysis([], 0, "NEUTRAL");
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchAnalysis = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: debouncedMessage }),
          signal: controller.signal,
        });

        if (!res.ok) return;

        const data: AnalyzeResponse = await res.json();
        setAnalysis(data.flags, data.score, data.tone);
        revealFlagsProgressively();
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return; // Expected — request was cancelled
        }
      }
    };

    fetchAnalysis();

    return () => {
      controller.abort();
    };
  }, [debouncedMessage, setAnalysis, revealFlagsProgressively]);

  // Show identity gate if no identity set
  if (!identity) {
    return <IdentityGate />;
  }

  const roleColor =
    identity.role === "MANAGER" ? "#c9a84c" : "#5e8fff";

  return (
    <div
      className="min-h-screen"
      style={{ background: "#080810" }}
    >
      {/* Alert Popup (modal) */}
      <AlertPopup />

      {/* Main Layout */}
      <div className="flex flex-col md:flex-row min-h-screen max-w-[1400px] mx-auto">
        {/* ═══ Left Column (60%) ═══ */}
        <div className="w-full md:w-[60%] p-6 flex flex-col">
          {/* Header Bar */}
          <div className="flex items-center justify-between mb-6">
            {/* Left: Identity */}
            <div className="flex items-center gap-2">
              <span
                className="inline-block rounded-full"
                style={{
                  width: "8px",
                  height: "8px",
                  background: roleColor,
                }}
              />
              <span className="text-sm" style={{ color: "#e8e8e0" }}>
                {identity.name}
              </span>
              <span
                className="text-[9px] uppercase tracking-[2px] px-2 py-0.5 rounded"
                style={{
                  color: roleColor,
                  background: `${roleColor}15`,
                  border: `1px solid ${roleColor}25`,
                }}
              >
                {identity.role}
              </span>
            </div>

            {/* Center: App Name */}
            <h1
              className="text-lg font-bold hidden md:block"
              style={{
                color: "#c9a84c",
                fontFamily: "Georgia, serif",
              }}
            >
              HumanityGPT
            </h1>

            {/* Right: Version */}
            <span
              className="text-[9px] uppercase tracking-[2px]"
              style={{ color: "#4a4a60" }}
            >
              V1 Prototype
            </span>
          </div>

          {/* Workspace Label */}
          <p
            className="text-[10px] uppercase tracking-[3px] mb-4"
            style={{ color: "#4a4a60" }}
          >
            Workplace Communication
          </p>

          {/* Message Input */}
          <MessageInput />

          {/* Risk Meter */}
          <div className="mt-4 flex justify-center">
            <div className="w-full max-w-[200px]">
              <RiskMeter />
            </div>
          </div>

          {/* Send Button */}
          <div className="mt-auto pt-4">
            <SendButton />
          </div>
        </div>

        {/* ═══ Right Column (40%) ═══ */}
        <div
          className="w-full md:w-[40%] p-6 flex flex-col"
          style={{
            borderLeft: "1px solid #1a1a2840",
          }}
        >
          {/* Flag Panel */}
          <FlagPanel />

          {/* Audit Trail */}
          <div className="flex-1 mt-4">
            <AuditTrail />
          </div>
        </div>
      </div>
    </div>
  );
}
