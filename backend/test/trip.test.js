import test from 'node:test';
import assert from 'node:assert/strict';
import { addCalendarDays, parseDate, validateTripInput } from '../src/utils/tripValidation.js';

const base = { title: 'A careful trip', destinationIds: ['banff-canada', 'kyoto-japan'], startDate: '2030-05-01', endDate: '2030-05-03', travellerCount: 2 };

test('trip validation accepts multiple destinations and optional fields', () => {
  const result = validateTripInput(base);
  assert.deepEqual(result.errors, []);
  assert.equal(result.value.destinationIds.length, 2);
});

test('trip validation rejects invalid dates and traveller counts', () => {
  const result = validateTripInput({ ...base, startDate: '2030-05-04', endDate: '2030-05-03', travellerCount: 0 });
  assert.ok(result.errors.some((error) => error.includes('End date')));
  assert.ok(result.errors.some((error) => error.includes('Traveller count')));
  assert.equal(parseDate('2030-02-30'), null);
});

test('itinerary validation preserves unscheduled activities for planner overlap warnings', () => {
  const result = validateTripInput({ ...base, itinerary: [{ dayNumber: 1, date: '2030-05-01', activities: [{ title: 'Morning', startTime: '09:00', endTime: '11:00' }, { title: 'Museum', startTime: '10:30', endTime: '12:00' }, { title: 'Free walk' }] }] });
  assert.ok(result.errors.some((error) => error.includes('end after it starts')) === false);
  assert.deepEqual(result.errors, []);
  assert.equal(result.value.itinerary[0].activities[2].startTime, '');
  assert.equal(result.value.itinerary[0].activities[2].endTime, '');
});

test('itinerary validation rejects activities assigned to unselected destinations', () => {
  const result = validateTripInput({ ...base, itinerary: [{ dayNumber: 1, date: '2030-05-01', activities: [{ title: 'Other place', destinationId: 'santorini-greece' }] }] });
  assert.ok(result.errors.some((error) => error.includes('unselected destination')));
});

test('trip preparation items are validated and preserved', () => {
  const result = validateTripInput({ ...base, packingList: [{ label: 'Passport' }, { label: 'Adapter', completed: true }], preparationChecklist: [{ label: 'Notify bank', notes: 'Before departure' }] });
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.value.packingList.map((item) => item.label), ['Passport', 'Adapter']);
  assert.equal(result.value.packingList[1].completed, true);
  assert.equal(result.value.preparationChecklist[0].notes, 'Before departure');
});

test('itinerary day order rejects duplicate or backward dates', () => {
  const result = validateTripInput({ ...base, itinerary: [{ dayNumber: 1, date: '2030-05-02', activities: [] }, { dayNumber: 1, date: '2030-05-01', activities: [] }] });
  assert.ok(result.errors.some((error) => error.includes('day number')));
  assert.ok(result.errors.some((error) => error.includes('itinerary date')));
});

test('calendar-day arithmetic remains stable across year boundaries', () => {
  assert.equal(addCalendarDays(parseDate('2030-12-31'), 1).toISOString().slice(0, 10), '2031-01-01');
  assert.equal(addCalendarDays(parseDate('2032-02-28'), 1).toISOString().slice(0, 10), '2032-02-29');
});
