/* test('has title', async ({ page }) => {
 // await page.goto('https://vpp-cms-qa-demo.inseincvirtuals.com/?isReal=false&languageCode=en-GB&gameCode=GENERIC-GAME&currencyCode=XXX&extraData=Platformtype%3dd%26operatorCode%3d177');

  // Expect a title "to contain" a substring.
//  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
 // await page.goto('https://playwright.dev/');
  // Click the get started link.
  //await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
 // await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
*/

// e2e/tests/example.spec.ts
import { test, expect } from '@playwright/test';
import { buildVirtualsUrl, buildVirtualsUrl1, getAllTestEnvironments } from '../utils/url-builder';

// Option 1: Single specific combination + environment
test('loads Betfair desktop in Demo', async ({ page }) => {
  const config = {
    name: "Desktop EN-GB GBP op177",
    languageCode: "en-GB",
    currencyCode: "GBP",
    operatorCode: "177",
    platform: "d" as const,
  };

  const url = buildVirtualsUrl(config, "QA1");
  // → http://demo/?isReal=false&languageCode=en-GB&gameCode=GENERIC-GAME&currencyCode=GBP&extraData=Platformtype%3dd%26operatorCode%3d177
  console.log(`Generated URL: ${url}`);
  await page.goto(url);
  await expect(page).toHaveURL(/demo/);
});

// Option 2: Loop over many combinations (data-driven)
const allEnvs = getAllTestEnvironments();

for (const env of allEnvs.slice(0, 4)) { // limit for example
  test(`loads ${env.name}`, async ({ page }) => {
    const url = buildVirtualsUrl1(env);
    console.log(`Generated URL for ${env.name}: ${url}`);
    await page.goto(url);
    // your assertions...
  });
}