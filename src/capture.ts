import { chromium } from "playwright";

export interface PageSnapshot {
  url: string;
  viewportWidth: number;
  scrollWidth: number;
  horizontalOverflowPx: number;
  hasMainLandmark: boolean;
  bodyText: string;
  h1Text: string;
}

export async function capturePage(url: string, width = 1280, height = 800): Promise<PageSnapshot> {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(url, { waitUntil: "networkidle" });
    const data = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      hasMainLandmark: Boolean(document.querySelector("main")),
      bodyText: (document.body?.innerText ?? "").slice(0, 4000),
      h1Text: document.querySelector("h1")?.textContent?.trim() ?? "",
    }));
    return {
      url,
      ...data,
      horizontalOverflowPx: Math.max(0, data.scrollWidth - data.viewportWidth),
    };
  } finally {
    await browser.close();
  }
}
