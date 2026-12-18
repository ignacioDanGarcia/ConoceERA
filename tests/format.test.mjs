import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatNumber, formatUsd } from '../src/lib/format.mjs';

test('formatea miles con punto (es-AR)', () => {
  assert.equal(formatNumber(1400), '1.400');
  assert.equal(formatUsd(1490), 'USD 1.490');
});
