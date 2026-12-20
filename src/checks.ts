import type { PageSnapshot } from "./capture.js";

export interface CheckIssue {
  id: string;
  severity: "WARN" | "ERROR";
  message: string;
}

const GENERIC_SLOP_PHRASES = [
  "revolutionize your workflow",
  "supercharge your productivity",
  "next-generation platform",
  "lorem ipsum",
];

export function runChecks(snapshot: PageSnapshot): CheckIssue[] {
  const issues: CheckIssue[] = [];
  if (snapshot.horizontalOverflowPx > 0) {
    issues.push({
      id: "UV-OVERFLOW-001",
      severity: "ERROR",
      message: `Horizontal overflow detected: ${snapshot.horizontalOverflowPx}px.`,
    });
  }
  if (!snapshot.hasMainLandmark) {
    issues.push({
      id: "UV-A11Y-001",
      severity: "WARN",
      message: "Missing <main> landmark element.",
    });
  }
  const lower = snapshot.bodyText.toLowerCase();
  for (const phrase of GENERIC_SLOP_PHRASES) {
    if (lower.includes(phrase)) {
      issues.push({
        id: "UV-SLOP-001",
        severity: "WARN",
        message: `Generic placeholder copy detected: "${phrase}".`,
      });
    }
  }
  return issues;
}
