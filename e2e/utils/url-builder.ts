// e2e/utils/url-builder.ts
import * as fs from 'fs';
import * as path from 'path';
import { TestEnvironment, TestConfiguration } from '../config/types'; // adjust path if needed

// Load config once (or use import if using ESM + json loader)
const configPath = path.resolve(__dirname, '../config/environments.json');
const rawConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
const environmentsMap: Record<string, string> = rawConfig.environments;

/**
 * Builds full virtual sports URL using config + selected environment
 */
export function buildVirtualsUrl(
  config: TestConfiguration,
  environmentName: string = 'QA1' // default to Demo if not specified
): string {
  const baseUrl = environmentsMap[environmentName];
  console.log(`Building URL for environment: ${environmentName} → ${baseUrl}`);
  if (!baseUrl) {
    throw new Error(`Environment "${environmentName}" not found in environments.json`);
  }

  const params = new URLSearchParams({
    isReal: 'false',
    languageCode: config.languageCode,
    gameCode: 'GENERIC-GAME',
    currencyCode: config.currencyCode,
    extraData: `Platformtype=${config.platform}&operatorCode=${config.operatorCode}`,
  });

  // Clean up extraData encoding (URLSearchParams already encodes & correctly)
  return `${baseUrl}?${params.toString()}`;
}

/**
 * Convenience overload: pass full TestEnvironment (already has baseUrl)
 */
export function buildVirtualsUrl(env: TestEnvironment): string {
  const params = new URLSearchParams({
    isReal: 'false',
    languageCode: env.languageCode,
    gameCode: 'GENERIC-GAME',
    currencyCode: env.currencyCode,
    extraData: `Platformtype=${env.platform}&operatorCode=${env.operatorCode}`,
  });

  return `${env.baseUrl}?${params.toString()}`;
}

/**
 * Helper: get all possible environments with resolved base URLs
 * Useful for generating test matrix / projects
 */
export function getAllTestEnvironments(): TestEnvironment[] {
  const all: TestEnvironment[] = [];

  for (const operator of rawConfig.operators) {
    for (const cfg of operator.configurations as TestConfiguration[]) {
      for (const envName of Object.keys(environmentsMap)) {
        const fullEnv: TestEnvironment = {
          ...cfg,
          environment: envName,
          baseUrl: environmentsMap[envName],
          name: `${cfg.name} - ${envName}`, // optional: nicer display name
        };
        all.push(fullEnv);
      }
    }
  }

  return all;
}