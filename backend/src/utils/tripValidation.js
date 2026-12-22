import { getDestination } from '../services/destinationProvider.js';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function parseDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

export function addCalendarDays(date, days) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime()) || !Number.isInteger(days)) return null;
  const result = new Date(date.getTime());
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function text(value, max) { return typeof value === 'string' ? value.trim().slice(0, max) : ''; }

function destinationIds(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => text(item, 120)).filter(Boolean))].slice(0, 20);
}

function preparationItems(value, label, errors) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 100) { errors.push(`${label} must contain no more than 100 items.`); return []; }
  return value.map((item) => ({ label: text(item?.label, 160), completed: item?.completed === true, notes: text(item?.notes, 300) })).filter((item) => item.label);
}

function coordinates(value) {
  if (!value || typeof value !== 'object') return undefined;
  const latitude = Number(value.latitude); const longitude = Number(value.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return undefined;
  return { latitude, longitude };
}

export function validateTripInput(body = {}, { requireItinerary = false } = {}) {
  const errors = [];
  const startDate = parseDate(body.startDate); const endDate = parseDate(body.endDate);
  const destinations = destinationIds(body.destinationIds);
  if (!text(body.title, 160)) errors.push('Trip title is required.');
  if (!startDate) errors.push('Start date must use YYYY-MM-DD.');
  if (!endDate) errors.push('End date must use YYYY-MM-DD.');
  if (startDate && endDate && endDate < startDate) errors.push('End date cannot precede start date.');
  if (!destinations.length) errors.push('Select at least one destination.');
  const travellerCount = Number(body.travellerCount);
  if (!Number.isInteger(travellerCount) || travellerCount < 1 || travellerCount > 50) errors.push('Traveller count must be a whole number from 1 to 50.');
  const unknownDestinations = destinations.filter((id) => !getDestination(id));
  if (unknownDestinations.length) errors.push('One or more selected destinations are unavailable.');
  const itinerary = normalizeItinerary(body.itinerary, startDate, endDate, destinations, errors);
  const packingList = preparationItems(body.packingList, 'Packing list', errors);
  const preparationChecklist = preparationItems(body.preparationChecklist, 'Preparation checklist', errors);
  if (requireItinerary && !itinerary.length) errors.push('At least one itinerary day is required.');
  return { errors, value: { title: text(body.title, 160), description: text(body.description, 1000), origin: text(body.origin, 160), destinationIds: destinations, startDate, endDate, travellerCount, preferences: text(body.preferences, 1000), packingList, preparationChecklist, personalizationEnabled: body.personalizationEnabled !== false, status: ['planning', 'ready', 'completed'].includes(body.status) ? body.status : 'planning', itinerary } };
}

export function normalizeItinerary(value, startDate, endDate, tripDestinations, errors = []) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 366) { errors.push('Itinerary days must be an array with no more than 366 days.'); return []; }
  return value.map((rawDay, dayIndex) => {
    const dayNumber = Number(rawDay?.dayNumber || dayIndex + 1);
    const date = parseDate(rawDay?.date) || (startDate ? addCalendarDays(startDate, dayIndex) : null);
    if (!Number.isInteger(dayNumber) || dayNumber < 1) errors.push(`Day ${dayIndex + 1} has an invalid day number.`);
    if (!date || (startDate && endDate && (date < startDate || date > endDate))) errors.push(`Day ${dayIndex + 1} must fall within the trip dates.`);
    const previousDay = dayIndex > 0 ? value[dayIndex - 1] : null;
    const previousNumber = previousDay ? Number(previousDay.dayNumber || dayIndex) : null;
    const previousDate = previousDay ? parseDate(previousDay.date) : null;
    if (dayIndex > 0 && Number.isInteger(dayNumber) && dayNumber <= previousNumber) errors.push(`Day ${dayIndex + 1} must follow the previous day number.`);
    if (dayIndex > 0 && date && previousDate && date <= previousDate) errors.push(`Day ${dayIndex + 1} must follow the previous itinerary date.`);
    const destinationId = text(rawDay?.destinationId, 120);
    if (destinationId && !tripDestinations.includes(destinationId)) errors.push(`Day ${dayIndex + 1} uses a destination not selected for this trip.`);
    const activities = Array.isArray(rawDay?.activities) ? rawDay.activities.slice(0, 100).map((rawActivity, activityIndex) => {
      const startTime = text(rawActivity?.startTime, 5); const endTime = text(rawActivity?.endTime, 5);
      if (startTime && !TIME_PATTERN.test(startTime)) errors.push(`Activity ${activityIndex + 1} on day ${dayNumber} has an invalid start time.`);
      if (endTime && !TIME_PATTERN.test(endTime)) errors.push(`Activity ${activityIndex + 1} on day ${dayNumber} has an invalid end time.`);
      if (startTime && endTime && endTime <= startTime) errors.push(`Activity ${activityIndex + 1} on day ${dayNumber} must end after it starts.`);
      const activityDestinationId = text(rawActivity?.destinationId, 120);
      if (activityDestinationId && !tripDestinations.includes(activityDestinationId)) errors.push(`Activity ${activityIndex + 1} on day ${dayNumber} uses an unselected destination.`);
      const duration = rawActivity?.estimatedDurationMinutes === '' || rawActivity?.estimatedDurationMinutes === undefined ? undefined : Number(rawActivity.estimatedDurationMinutes);
      if (duration !== undefined && (!Number.isInteger(duration) || duration < 1 || duration > 1440)) errors.push(`Activity ${activityIndex + 1} on day ${dayNumber} has an invalid duration.`);
      return { title: text(rawActivity?.title, 160), description: text(rawActivity?.description, 1000), destinationId: activityDestinationId, place: text(rawActivity?.place, 160), address: text(rawActivity?.address, 300), coordinates: coordinates(rawActivity?.coordinates), startTime: TIME_PATTERN.test(startTime) ? startTime : '', endTime: TIME_PATTERN.test(endTime) ? endTime : '', category: text(rawActivity?.category, 60), notes: text(rawActivity?.notes, 1000), estimatedDurationMinutes: duration, order: activityIndex };
    }) : [];
    activities.forEach((activity) => { if (!activity.title) errors.push(`Activity on day ${dayNumber} requires a title.`); });
    return { dayNumber, date, title: text(rawDay?.title, 160), destinationId, notes: text(rawDay?.notes, 1000), activities };
  });
}
