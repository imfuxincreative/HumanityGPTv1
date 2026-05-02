import { create } from "zustand";
import { Flag, Tone, Role, Decision, AuditEntry } from "@/types";

interface RiskState {
  /* Identity */
  identity: { name: string; role: Role } | null;
  setIdentity: (name: string, role: Role) => void;

  /* Message */
  message: string;
  setMessage: (msg: string) => void;

  /* Analysis */
  flags: Flag[];
  visibleFlagIndices: number[];
  score: number;
  tone: Tone;
  setAnalysis: (flags: Flag[], score: number, tone: Tone) => void;
  revealFlagsProgressively: () => void;

  /* Alert */
  showAlert: boolean;
  openAlert: () => void;
  closeAlert: () => void;

  /* Audit */
  auditLog: AuditEntry[];
  commitDecision: (decision: Decision) => void;
}

export const useRiskStore = create<RiskState>((set, get) => ({
  /* ── Identity ────────────────────────────────── */
  identity: null,
  setIdentity: (name, role) => set({ identity: { name, role } }),

  /* ── Message ─────────────────────────────────── */
  message: "",
  setMessage: (msg) => set({ message: msg }),

  /* ── Analysis ────────────────────────────────── */
  flags: [],
  visibleFlagIndices: [],
  score: 0,
  tone: "NEUTRAL" as Tone,

  setAnalysis: (flags, score, tone) =>
    set({ flags, score, tone, visibleFlagIndices: [] }),

  revealFlagsProgressively: () => {
    const { flags } = get();
    if (flags.length === 0) return;

    let current = 0;
    const interval = setInterval(() => {
      if (current >= flags.length) {
        clearInterval(interval);
        return;
      }
      set((state) => ({
        visibleFlagIndices: [...state.visibleFlagIndices, current],
      }));
      current++;
    }, 300);
  },

  /* ── Alert ───────────────────────────────────── */
  showAlert: false,
  openAlert: () => set({ showAlert: true }),
  closeAlert: () => set({ showAlert: false }),

  /* ── Audit ───────────────────────────────────── */
  auditLog: [],

  commitDecision: (decision) => {
    const { message, flags, score, identity, visibleFlagIndices } = get();
    if (!identity) return;

    const entry: AuditEntry = {
      id: crypto.randomUUID(),
      name: identity.name,
      role: identity.role,
      timestamp: new Date().toISOString(),
      preview:
        message.length > 100 ? message.slice(0, 100) + "…" : message,
      score,
      flagLabels: visibleFlagIndices.map((i) => flags[i]?.label).filter(Boolean),
      decision,
    };

    set((state) => ({
      auditLog: [entry, ...state.auditLog],
      message: "",
      flags: [],
      visibleFlagIndices: [],
      score: 0,
      tone: "NEUTRAL" as Tone,
    }));
  },
}));
