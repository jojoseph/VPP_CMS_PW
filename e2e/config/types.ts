// e2e/config/types.ts  (recommended - reusable across files)
export interface ConfigEnvironment {
  name: string;           // "Demo" | "QA1" | "QA2" | "Prod"
  baseUrl: string;
}

export interface TestConfiguration {
  name: string;           // e.g. "Desktop EN-GB GBP op177"
  languageCode: string;
  currencyCode: string;
  operatorCode: string;
  platform: 'd' | 'm';
  environment?: string;   // ← new: "Demo", "QA1", etc.
}

export interface TestEnvironment extends TestConfiguration {
  baseUrl: string;        // resolved base URL
}