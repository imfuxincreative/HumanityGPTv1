export type Severity = "critical" | "high" | "medium";
export type FlagType = "LEGAL" | "TONE";
export type Tone = "NEUTRAL" | "ELEVATED" | "HIGH RISK" | "CRITICAL";
export type Decision = "rewrite" | "sendAnyway";
export type Role = "MANAGER" | "EMPLOYEE";

export interface Flag {
  triggerWord: string;
  type: FlagType;
  level: Severity;
  label: string;
  detail: string;
}

export interface AuditEntry {
  id: string;
  name: string;
  role: Role;
  timestamp: string;
  preview: string;
  score: number;
  flagLabels: string[];
  decision: Decision;
}

export interface AnalyzeResponse {
  flags: Flag[];
  score: number;
  tone: Tone;
}
