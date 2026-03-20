import { test as base } from '@playwright/test';
import { SportsbookPage } from '../pages/sportsbook.page';
import * as path from 'path';
import * as fs from 'fs';

const configPath = path.resolve(__dirname, '../config/config.json');
const appConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

type MyFixtures = {
  sportsbookPage: SportsbookPage;
};

export const test = base.extend<MyFixtures>({
  sportsbookPage: async ({ page }, use) => {
    const sportsbook = new SportsbookPage(page, appConfig);
    await sportsbook.navigate();
    // Add auth/login if needed
    await use(sportsbook);
  },
});