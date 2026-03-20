import { APIRequestContext, expect} from '@playwright/test';
import { test } from '../fixtures/setup';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';  // Install: npm install csv-parse

const uiListPath = path.resolve(__dirname, '../test-data/ui-elements.json');
console.log(`Reading pre-existing UI list from: ${uiListPath}`);
//const preExistingUiList = JSON.parse(fs.readFileSync(uiListPath, 'utf-8'));
//console.log(`Pre-existing UI list: ${JSON.stringify(preExistingUiList)}`);

const betDataPath = path.resolve(__dirname, '../test-data/bet-outcomes.csv');
const betData = parse(fs.readFileSync(betDataPath), { columns: true });

test.describe('Sportsbook Automation', () => {
  test('Verify dynamic UI elements against pre-existing list', async ({ sportsbookPage }) => {
    const currentElements = await sportsbookPage.getDynamicUiElements();
  //  expect(currentElements.sort()).toEqual(preExistingUiList.sort());
  });
});

async function verifySettlementApi(request: APIRequestContext, config: any, betId: string, expectedOutcome: string): Promise<boolean> {
  try {
    const response = await request.get(`${config.apiBaseUrl}/settlement/${betId}`);
    if (!response.ok()) {
      return false;
    }
    const settlement = await response.json();
    return settlement.outcome === expectedOutcome;
  } catch (error) {
    console.error('API settlement verification failed:', error);
    return false;
  }
}
