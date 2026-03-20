import { Page } from '@playwright/test';
import pixelmatch from 'pixelmatch';  // Install: npm install pixelmatch pngjs
import { PNG } from 'pngjs';
import * as fs from 'fs';

export async function compareScreenshots(page: Page, baselinePath: string, currentPath: string, threshold: number): Promise<boolean> {
  await page.screenshot({ path: currentPath });
  const img1 = PNG.sync.read(fs.readFileSync(baselinePath));
  const img2 = PNG.sync.read(fs.readFileSync(currentPath));
  const { width, height } = img1;
  const numDiffPixels = pixelmatch(img1.data, img2.data, null, width, height, { threshold });
  return numDiffPixels === 0;
}

// For videos: Suggest using ffmpeg (external), or screenshot key frames
export async function compareVideoFrames(page: Page, videoSelector: string, frameTimes: number[], baselineDir: string) {
  // Play video, pause at times, screenshot, compare
  const video = page.locator(videoSelector);
  for (const time of frameTimes) {
    await video.evaluate((v, t) => { (v as HTMLVideoElement).currentTime = t; }, time);
    await page.screenshot({ path: `temp-frame-${time}.png` });
    // Compare with baselineDir/`frame-${time}.png` using above function
  }
}