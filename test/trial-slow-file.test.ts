import { expect, test } from 'bun:test';
for (const n of [1, 2, 3, 4]) test(`trial wait ${n}`, async () => { await Bun.sleep(10_000); expect(n).toBeGreaterThan(0); }, 20_000);
