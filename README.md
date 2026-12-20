<div align="center">

# ui-verify

**Headless Playwright verifier for layout overflow, `<main>` landmarks, and placeholder copy.**

[![CI](https://github.com/ajmalcs/ui-verify/actions/workflows/ci.yml/badge.svg)](https://github.com/ajmalcs/ui-verify/actions/workflows/ci.yml)
[![Daily Regression Suite](https://github.com/ajmalcs/ui-verify/actions/workflows/regression-suite.yml/badge.svg)](https://github.com/ajmalcs/ui-verify/actions/workflows/regression-suite.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D22-339933?logo=node.js&logoColor=white)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](./tsconfig.json)

</div>

---

## Why This Exists

Automated code generation often passes TypeScript compilation and unit tests while shipping broken layouts — horizontal overflow, missing `<main>` landmarks, or leftover placeholder copy (`lorem ipsum`, generic boilerplate phrases). `ui-verify` renders a URL in headless Chromium via Playwright, runs deterministic checks, compares overflow against a baseline, and returns structured JSON with CI-friendly exit codes.

## Quickstart (under 60 seconds)

```bash
git clone https://github.com/ajmalcs/ui-verify.git
cd ui-verify
npm install && npm run build
npx playwright install chromium

# Verify any local or deployed URL
npm run verify -- http://localhost:3000
```

Example JSON output:

```json
{
  "url": "http://localhost:3000",
  "issues": [
    {
      "id": "UV-A11Y-001",
      "severity": "WARN",
      "message": "Missing <main> landmark element."
    }
  ],
  "diff": {
    "overflowDeltaPx": 0,
    "regression": false
  }
}
```

`ui-verify` exits with code `1` if any issue has severity `ERROR` (such as `UV-OVERFLOW-001`), and `0` otherwise.

## How It Works

```mermaid
flowchart LR
  A["Target URL"] --> B["capturePage() (Playwright Chromium)"]
  B --> C["PageSnapshot (viewport, DOM, text)"]
  C --> D["runChecks()"]
  C --> E["compareMetrics()"]
  T["starter-baselines/thresholds.json"] --> F["Daily Regression Suite (05:00 UTC)"]
  D --> G["JSON Report + Exit Code"]
  E --> G
```

## Core Features

- **Headless DOM & layout capture** (`src/capture.ts`): opens target pages in Chromium (`1280x800` default viewport) and measures `scrollWidth`, `innerWidth`, `<main>` landmark presence, `<h1>` text, and body copy.
- **Built-in heuristic checks** (`src/checks.ts`):
  - `UV-OVERFLOW-001` (`ERROR`): detects horizontal overflow (`scrollWidth > viewportWidth`).
  - `UV-A11Y-001` (`WARN`): checks for a semantic `<main>` landmark element.
  - `UV-SLOP-001` (`WARN`): flags placeholder/generic copy (`lorem ipsum`, `next-generation platform`, etc.).
- **Baseline metric diffing** (`src/diff.ts`): calculates `overflowDeltaPx` and a boolean `regression` flag.
- **Starter threshold schema** ([`templates/starter-baselines/thresholds.json`](./templates/starter-baselines/thresholds.json)): defines `maxHorizontalOverflowPx`, `requireMainLandmark`, and `minWcagContrastRatio`.
- **Automated daily suite** (`.github/workflows/regression-suite.yml`, `05:00 UTC`): builds TypeScript, validates `thresholds.json` bounds (WCAG contrast `>= 3.0`, overflow `>= 0`, boolean landmark flag), and commits only when real baseline diffs exist.

## Setup & Configuration Guide

### Prerequisites
- Node.js `>= 22`
- Playwright Chromium browser binary (`npx playwright install chromium` for live URL checks)

### Local Development
```bash
npm install
npm run build        # compiles TypeScript into dist/
```

### CLI Usage
```text
ui-verify <url>
# or via npm script:
npm run verify -- <url>
```

| Exit Code | Meaning |
| :--- | :--- |
| `0` | No `ERROR`-severity issues detected (`WARN` issues may still be present). |
| `1` | Missing URL argument or at least one `ERROR`-severity issue detected. |

### Threshold Configuration Example
[`templates/starter-baselines/thresholds.json`](./templates/starter-baselines/thresholds.json):

```json
{
  "maxHorizontalOverflowPx": 0,
  "requireMainLandmark": true,
  "minWcagContrastRatio": 4.5
}
```

### Running Build & Threshold Validation
```bash
npm run build
node --input-type=module -e '
  import fs from "node:fs";
  const t = JSON.parse(fs.readFileSync("templates/starter-baselines/thresholds.json", "utf8"));
  console.log(t);
'
```

## Roadmap

- Wire `templates/starter-baselines/thresholds.json` directly into `bin/ui-verify.ts` via a `--thresholds` flag.
- Add configurable viewport presets (mobile, tablet, desktop) and an HTML test fixture for CI smoke tests.
- Expand accessibility checks to measure computed color contrast, heading hierarchy, and tap target sizes.

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding checks and baseline templates.

## License

Released under the [MIT License](./LICENSE).
