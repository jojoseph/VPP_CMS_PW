import { expect} from '@playwright/test';
import { test } from '../fixtures/setup';
import { compareScreenshots, compareVideoFrames } from '../utils/visual.utils';


test.describe('Visual Regression', () => {
  test('Compare sportsbook UI screenshot', async ({ sportsbookPage }) => {
    const baseline = 'e2e/visual-baselines/sportsbook-baseline.png';
    const current = 'temp-sportsbook.png';
  //  const isMatch = await compareScreenshots(sportsbookPage.page, baseline, current, sportsbookPage.config.visualThreshold);
  //  expect(isMatch).toBe(true);
  });

  test('Compare video frames', async ({ sportsbookPage }) => {
    // Assuming a video element on page
  //  await compareVideoFrames(sportsbookPage.getPage(), '.sportsbook-video', [0, 5, 10], 'e2e/visual-baselines/video-frames');
    // Add assertions based on comparisons
  });
});