import { APIRequestContext } from '@playwright/test';

export async function verifySettlementApi(request: APIRequestContext, config: any, betId: string, expected: 'win' | 'lose') {
  const response = await request.get(`${config.apiEndpoints.settlements}/${betId}`);
  const data = await response.json();
  return data.outcome === expected;
}