# ui-verify

[![CI](https://github.com/ajmalcs/ui-verify/actions/workflows/ci.yml/badge.svg)](https://github.com/ajmalcs/ui-verify/actions/workflows/ci.yml)
[![Regression Suite](https://github.com/ajmalcs/ui-verify/actions/workflows/regression-suite.yml/badge.svg)](https://github.com/ajmalcs/ui-verify/actions/workflows/regression-suite.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Headless visual anti-slop and regression harness giving coding agents eyes to catch broken or generic UIs before shipping.

## Quickstart

```bash
npm install
npx playwright install chromium
npx tsx bin/ui-verify.ts http://localhost:3000
```

## Built-in Checks

- **Horizontal overflow detection** across desktop and mobile viewports
- **WCAG AA contrast heuristics** for text vs. background colors
- **Anti-slop layout checks** flagging generic boilerplate headings or missing landmark structure
- **Baseline diffing** against `templates/starter-baselines/`

## License

MIT © [ajmalcs](https://github.com/ajmalcs)
