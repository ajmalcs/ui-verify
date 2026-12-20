#!/usr/bin/env node
import { capturePage } from "../src/capture.js";
import { runChecks } from "../src/checks.js";
import { compareMetrics } from "../src/diff.js";

const url = process.argv[2];
if (!url) {
  console.error("Usage: ui-verify <url>");
  process.exit(1);
}

const snapshot = await capturePage(url);
const issues = runChecks(snapshot);
const diff = compareMetrics(snapshot, { horizontalOverflowPx: 0, genericCopyHits: 0 });

console.log(JSON.stringify({ url, issues, diff }, null, 2));
process.exit(issues.some((i) => i.severity === "ERROR") ? 1 : 0);
