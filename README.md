# HumanityGPT — V1 Prototype

> "Check before you send." — Real-time risk detection for workplace communication.

---

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Folder Structure

```
/app
  /api/analyze/route.ts   — POST endpoint: accepts message, returns risk analysis
  layout.tsx              — Root layout with metadata and global CSS
  page.tsx                — Main page: orchestrates all components, handles debounce + API
  globals.css             — Design tokens, scrollbar styles, Tailwind directives

/components
  IdentityGate.tsx        — Full-screen login: name + role selection
  MessageInput.tsx        — Textarea with transparent highlight overlay for trigger words
  FlagCard.tsx            — Animated risk flag card (Framer Motion)
  FlagPanel.tsx           — Renders progressively revealed flags with AnimatePresence
  RiskMeter.tsx           — SVG arc gauge + tone progress bar
  SendButton.tsx          — Contextual send button (safe vs risky behavior)
  AlertPopup.tsx          — Modal warning with rewrite/send-anyway options
  AuditEntry.tsx          — Single audit log row with role, preview, decision
  AuditTrail.tsx          — Scrollable decision history list

/hooks
  useDebounce.ts          — Generic debounce hook (useEffect + setTimeout)

/lib
  analyzeRisk.ts          — Hardcoded trigger rules, score calculation, tone derivation

/store
  useRiskStore.ts         — Zustand store: identity, message, analysis, alert, audit log

/types
  index.ts                — TypeScript types: Severity, Flag, AuditEntry, AnalyzeResponse, etc.
```

---

## Architecture Decisions

This prototype uses a **client-first architecture** with Next.js App Router. All state lives in a single Zustand store — identity, active message, analysis results, and the audit log are managed in-memory with no external database. The API route (`/api/analyze`) exists to simulate a backend service boundary; in production, this would connect to an NLP model or rules engine. The UI uses a **highlight overlay pattern** for the textarea — a transparent `<textarea>` sits atop a `<div>` that renders the same text with `<mark>` spans for trigger-word highlighting. This avoids the limitations of native textareas (which don't support inline HTML) while keeping the editing experience native. Framer Motion handles progressive flag reveal animations and modal transitions. Tailwind CSS handles layout/spacing with inline styles used only for exact design-token hex values that Tailwind can't express natively.

---

## Why Debounce Over WebSockets

Debounce was chosen over WebSockets for this prototype because the analysis is **stateless and request-response** — each keystroke produces a complete, independent analysis result. A 600ms debounce ensures we only analyze after the user pauses typing, avoiding unnecessary intermediate API calls. WebSockets would add connection management complexity (reconnection logic, heartbeats, state synchronisation) with no benefit, since there's no server-initiated push, no streaming, and no collaborative state. The AbortController pattern ensures that stale in-flight requests are cancelled when the user types again, giving us the responsiveness benefits of WebSockets without the infrastructure cost. For a production system with real-time collaboration or streaming AI analysis, WebSockets would become appropriate.
