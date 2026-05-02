"use client";

import { useState } from "react";
import { useRiskStore } from "@/store/useRiskStore";
import type { Role } from "@/types";

export default function IdentityGate() {
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const setIdentity = useRiskStore((s) => s.setIdentity);

  const canSubmit = name.trim().length > 0 && role !== null;

  const handleSubmit = () => {
    if (canSubmit && role) {
      setIdentity(name.trim(), role);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "#080810" }}
    >
      <div
        className="w-full max-w-[400px] rounded-xl p-8"
        style={{ background: "#0e0e1c", border: "1px solid #1a1a28" }}
      >
        {/* App Name */}
        <h1
          className="text-center text-3xl font-bold mb-2"
          style={{ color: "#c9a84c", fontFamily: "Georgia, serif" }}
        >
          HumanityGPT
        </h1>

        {/* Tagline */}
        <p
          className="text-center text-sm mb-8"
          style={{ color: "#4a4a60" }}
        >
          Check before you send.
        </p>

        {/* Name Input */}
        <div className="mb-5">
          <label
            className="block text-xs uppercase tracking-widest mb-2"
            style={{ color: "#4a4a60" }}
          >
            Your name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-lg px-4 py-3 text-sm"
            style={{
              background: "#0b0b16",
              border: "1px solid #1a1a28",
              color: "#e8e8e0",
              fontFamily: "Georgia, serif",
              outline: "none",
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
          />
        </div>

        {/* Role Toggle */}
        <div className="mb-6">
          <label
            className="block text-xs uppercase tracking-widest mb-2"
            style={{ color: "#4a4a60" }}
          >
            Your role
          </label>
          <div className="flex gap-3">
            {(["MANAGER", "EMPLOYEE"] as Role[]).map((r) => {
              const selected = role === r;
              return (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className="flex-1 rounded-lg px-4 py-3 text-xs uppercase tracking-widest transition-all duration-200"
                  style={{
                    background: "#0b0b16",
                    border: selected
                      ? "1px solid #c9a84c"
                      : "1px solid #1a1a28",
                    color: selected ? "#c9a84c" : "#4a4a60",
                    fontFamily: "Georgia, serif",
                    cursor: "pointer",
                  }}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="w-full rounded-lg px-4 py-3 text-sm uppercase tracking-widest transition-all duration-200"
          style={{
            background: canSubmit ? "#c9a84c" : "#1a1a28",
            color: canSubmit ? "#080810" : "#4a4a60",
            border: "none",
            fontFamily: "Georgia, serif",
            fontWeight: 600,
            cursor: canSubmit ? "pointer" : "not-allowed",
            opacity: canSubmit ? 1 : 0.5,
          }}
        >
          Enter
        </button>
      </div>
    </div>
  );
}
