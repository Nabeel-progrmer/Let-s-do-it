import test from 'node:test';
import assert from 'node:assert/strict';
import { convertMinorUnits, equalSplit, splitsTotal, toMinorUnits } from '../src/utils/money.js';
import { validateExpenseInput } from '../src/utils/expenseValidation.js';

test('minor units avoid floating point drift', () => {
  assert.equal(toMinorUnits('19.99', 'USD'), 1999);
  assert.equal(toMinorUnits('100', 'JPY'), 100);
  assert.equal(convertMinorUnits(1999, 'USD', 'EUR', 0.9), 1799);
});

test('equal splits reconcile remainder exactly', () => {
  const split = equalSplit(100, 3);
  assert.deepEqual(split, [34, 33, 33]);
  assert.equal(splitsTotal(split.map((amountMinor) => ({ amountMinor }))), 100);
});

test('invalid rates and currencies never produce a zero conversion', () => {
  assert.equal(convertMinorUnits(100, 'USD', 'EUR', 0), null);
  assert.equal(toMinorUnits(10, 'XXX'), null);
});

test('custom expense splits must reconcile exactly', () => {
  const trip = { startDate: new Date('2030-06-01'), endDate: new Date('2030-06-03') };
  const result = validateExpenseInput({ title: 'Dinner', amount: 100, currency: 'USD', expenseDate: '2030-06-01', paidBy: 'A', participants: ['A', 'B'], splits: [{ participant: 'A', amount: 60 }, { participant: 'B', amount: 40 }] }, trip);
  assert.deepEqual(result.errors, []);
  assert.equal(splitsTotal(result.value.splits), 10000);
  const invalid = validateExpenseInput({ title: 'Dinner', amount: 100, currency: 'USD', expenseDate: '2030-06-01', paidBy: 'A', participants: ['A', 'B'], splits: [{ participant: 'A', amount: 60 }, { participant: 'B', amount: 30 }] }, trip);
  assert.ok(invalid.errors.some((error) => error.includes('reconcile')));
});

test('expense dates reject calendar values that JavaScript would normalize', () => {
  const trip = { startDate: new Date('2030-02-01'), endDate: new Date('2030-03-01') };
  const result = validateExpenseInput({ title: 'Dinner', amount: 10, currency: 'USD', expenseDate: '2030-02-30', paidBy: 'A', participants: ['A'] }, trip);
  assert.ok(result.errors.some((error) => error.includes('Expense date')));
});
