import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateFare } from './studio.js';

test('standing permission includes the C$25 boundary on a refundable fare', () => {
  for (const extra of [0, 18, 25]) {
    const decision = evaluateFare('bounded', extra, 'refundable', 25);
    assert.equal(decision.outcome, 'Booked');
    assert.match(decision.reason, /C\$25/);
  }
});

test('the receipt explains each condition that needs a decision', () => {
  for (const [extra, terms, reasons] of [
    [26, 'refundable', [/C\$26/, /C\$25/]],
    [25, 'final', [/final sale/i]],
    [60, 'final', [/C\$60/, /final sale/i]],
  ]) {
    const decision = evaluateFare('bounded', extra, terms, 25);
    assert.equal(decision.outcome, 'Approval needed');
    for (const reason of reasons) assert.match(decision.reason, reason);
  }
});

test('asking each time still applies to a free, refundable change', () => {
  assert.deepEqual(evaluateFare('ask', 0, 'refundable'), {
    outcome: 'Approval needed', reason: 'You asked to approve every replacement before it is booked.'
  });
});

test('invalid or incomplete inputs cannot produce a booking', () => {
  for (const values of [['bounded', NaN, 'refundable'], ['bounded', -1, 'refundable'],
    ['bounded', 1.1, 'refundable'], ['bounded', 61, 'refundable'], ['bounded', 10, ''],
    ['bounded', '', 'refundable'], ['other', 10, 'refundable']]) {
    assert.equal(evaluateFare(...values, 25).outcome, 'Check the inputs');
  }
});

test('each selected cap includes its boundary and excludes the next dollar', () => {
  for (const limit of [10, 25, 50]) {
    assert.equal(evaluateFare('bounded', limit, 'refundable', limit).outcome, 'Booked');
    const over = evaluateFare('bounded', limit + 1, 'refundable', limit);
    assert.equal(over.outcome, 'Approval needed');
    assert.ok(over.reason.includes('C$' + limit + ' limit'));
  }
  for (const limit of [0, 100, '25']) {
    assert.equal(evaluateFare('bounded', 10, 'refundable', limit).outcome, 'Check the inputs');
  }
});
