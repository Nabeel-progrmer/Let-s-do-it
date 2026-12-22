function dateOnly(value) { return value ? new Date(value).toISOString().slice(0, 10) : ''; }
function minute(value) { if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value || '')) return null; const [hours, minutes] = value.split(':').map(Number); return hours * 60 + minutes; }

export function analyzeTripPlan(trip = {}) {
  const issues = []; const assumptions = ['Travel time between destinations is not estimated unless a verified routing result is available.', 'Unscheduled activities are not assumed to fit a particular time.'];
  const start = dateOnly(trip.startDate); const end = dateOnly(trip.endDate); const days = Array.isArray(trip.itinerary) ? trip.itinerary : [];
  const seenDates = new Set();
  days.forEach((day, dayIndex) => {
    const dayDate = dateOnly(day.date); if (dayDate && (dayDate < start || dayDate > end)) issues.push(`Day ${day.dayNumber || dayIndex + 1} falls outside the trip dates.`);
    if (dayDate && seenDates.has(dayDate)) issues.push(`The itinerary contains more than one day for ${dayDate}.`); if (dayDate) seenDates.add(dayDate);
    const scheduled = (day.activities || []).map((activity) => ({ title: activity.title || 'Untitled activity', start: minute(activity.startTime), end: minute(activity.endTime) })).filter((activity) => activity.start !== null && activity.end !== null);
    scheduled.forEach((activity) => { if (activity.end <= activity.start) issues.push(`${activity.title} has an invalid time range.`); });
    for (let index = 1; index < scheduled.length; index += 1) if (scheduled[index].start < scheduled[index - 1].end) issues.push(`Activities overlap on day ${day.dayNumber || dayIndex + 1}.`);
  });
  return { status: issues.length ? 'needs_review' : 'no_detected_conflicts', issues: [...new Set(issues)], assumptions, source: 'deterministic application trip data' };
}

export function analyzeTripBudget(trip = {}, expenses = []) {
  const currency = trip.budget?.currency || 'USD'; const budgetMinor = Number.isSafeInteger(trip.budget?.totalMinor) ? trip.budget.totalMinor : 0; const known = expenses.filter((expense) => expense.currency === currency); const foreignCurrencies = [...new Set(expenses.filter((expense) => expense.currency !== currency).map((expense) => expense.currency))]; const actualMinor = known.reduce((sum, expense) => sum + (Number.isSafeInteger(expense.amountMinor) ? expense.amountMinor : 0), 0); const categoryMinor = {}; known.forEach((expense) => { categoryMinor[expense.category] = (categoryMinor[expense.category] || 0) + expense.amountMinor; });
  return { currency, budgetMinor, actualMinor, remainingMinor: budgetMinor - actualMinor, overBudget: actualMinor > budgetMinor, complete: foreignCurrencies.length === 0, foreignCurrencies, categoryMinor, assumptions: foreignCurrencies.length ? [`Expenses in ${foreignCurrencies.join(', ')} were excluded because a verified conversion was not supplied.`] : ['Actual expenses are compared in the trip budget currency.'], source: 'deterministic minor-unit financial engine' };
}
