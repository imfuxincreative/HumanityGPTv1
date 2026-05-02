import { Flag, Tone, AnalyzeResponse } from "@/types";

export const triggerRules: Flag[] = [
  {
    triggerWord: "I quit",
    type: "LEGAL",
    level: "critical",
    label: "Resignation Risk — ESA S.54",
    detail:
      "Resigning without notice may forfeit ESA severance entitlements.",
  },
  {
    triggerWord: "you're done",
    type: "LEGAL",
    level: "critical",
    label: "Termination Threat — ESA S.54",
    detail:
      "Termination language without documented cause violates Ontario ESA.",
  },
  {
    triggerWord: "not cut out",
    type: "LEGAL",
    level: "critical",
    label: "Constructive Dismissal Signal",
    detail:
      "Language implying unsuitability can constitute constructive dismissal.",
  },
  {
    triggerWord: "losing patience",
    type: "TONE",
    level: "high",
    label: "Emotional Escalation",
    detail: "Emotional language in writing creates HR liability.",
  },
  {
    triggerWord: "everyone has noticed",
    type: "LEGAL",
    level: "high",
    label: "Unsubstantiated Claim",
    detail:
      "Vague collective claims with no documentation have no legal standing.",
  },
  {
    triggerWord: "always had it out",
    type: "TONE",
    level: "high",
    label: "Unsubstantiated Accusation",
    detail:
      "Personal accusations without documented incidents won't survive HR.",
  },
  {
    triggerWord: "I refuse",
    type: "LEGAL",
    level: "high",
    label: "Insubordination Trigger",
    detail:
      "Refusal without formal objection weakens any constructive dismissal claim.",
  },
  {
    triggerWord: "telling everyone",
    type: "TONE",
    level: "high",
    label: "Reputational Threat",
    detail: "Public threats can expose you to counter-claims.",
  },
  {
    triggerWord: "you always",
    type: "TONE",
    level: "medium",
    label: "Absolute Language",
    detail:
      "Absolute statements are hard to defend and easy to challenge.",
  },
  {
    triggerWord: "never listen",
    type: "TONE",
    level: "medium",
    label: "Generalisation Risk",
    detail:
      "Generalisations without specific incidents weaken your position.",
  },
];

const scoreMap: Record<string, number> = {
  critical: 40,
  high: 20,
  medium: 10,
};

/**
 * Build a regex that allows up to 2 filler words between each word
 * of the trigger phrase. This lets "not cut out" match "not really cut out".
 */
function buildFlexiblePattern(trigger: string): RegExp {
  const words = trigger.toLowerCase().split(/\s+/);
  // Allow 0-2 words between each trigger word
  const pattern = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("(?:\\s+\\w+){0,2}\\s+");
  return new RegExp(pattern, "gi");
}

/**
 * Find all match ranges for a trigger in the message.
 * Returns array of { start, end } for each match.
 */
export function findTriggerMatches(
  message: string,
  triggerWord: string
): { start: number; end: number }[] {
  const results: { start: number; end: number }[] = [];

  // Try exact match first
  const lower = message.toLowerCase();
  const triggerLower = triggerWord.toLowerCase();
  let searchFrom = 0;
  while (searchFrom < lower.length) {
    const idx = lower.indexOf(triggerLower, searchFrom);
    if (idx === -1) break;
    results.push({ start: idx, end: idx + triggerWord.length });
    searchFrom = idx + 1;
  }

  // If no exact match, try flexible pattern
  if (results.length === 0) {
    const regex = buildFlexiblePattern(triggerWord);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(message)) !== null) {
      results.push({ start: match.index, end: match.index + match[0].length });
    }
  }

  return results;
}

export function analyzeText(message: string): AnalyzeResponse {
  const lower = message.toLowerCase();

  const matchedFlags: Flag[] = triggerRules.filter((rule) => {
    // Exact substring match
    if (lower.includes(rule.triggerWord.toLowerCase())) return true;
    // Flexible pattern match (allows filler words)
    const regex = buildFlexiblePattern(rule.triggerWord);
    return regex.test(message);
  });

  const rawScore = matchedFlags.reduce(
    (sum, flag) => sum + (scoreMap[flag.level] ?? 0),
    0
  );
  const score = Math.min(rawScore, 99);

  let tone: Tone = "NEUTRAL";
  const hasCritical = matchedFlags.some((f) => f.level === "critical");
  const highCount = matchedFlags.filter((f) => f.level === "high").length;

  if (hasCritical) {
    tone = "CRITICAL";
  } else if (highCount >= 2) {
    tone = "HIGH RISK";
  } else if (highCount === 1) {
    tone = "ELEVATED";
  }

  return { flags: matchedFlags, score, tone };
}
