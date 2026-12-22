export const achievementRules = [
  { key: 'first-journey', title: 'First Journey', description: 'Explicitly record your first visited destination.', test: (visits) => visits.length >= 1 },
  { key: 'five-destinations', title: 'Five Destinations', description: 'Visit five distinct destinations.', test: (visits) => new Set(visits.map((visit) => visit.destinationId)).size >= 5 },
  { key: 'ten-cities', title: 'Ten Cities', description: 'Record visits to ten cities or regions.', test: (visits) => visits.filter((visit) => visit.city || visit.region).length >= 10 },
  { key: 'multi-country', title: 'Multi-Country Explorer', description: 'Visit destinations in three countries.', test: (visits) => new Set(visits.map((visit) => visit.country).filter(Boolean)).size >= 3 },
  { key: 'mountain-explorer', title: 'Mountain Explorer', description: 'Record a destination categorized as mountains or nature.', test: (visits) => visits.some((visit) => /mountain|nature/i.test(`${visit.name} ${visit.region}`)) },
  { key: 'coastal-explorer', title: 'Coastal Explorer', description: 'Record a destination categorized as coast or island.', test: (visits) => visits.some((visit) => /coast|island|ocean|beach/i.test(`${visit.name} ${visit.region}`)) }
];
export function eligibleAchievements(visits) { return achievementRules.filter((rule) => rule.test(visits)).map(({ test, ...achievement }) => achievement); }
export function passportSummary(visits) { return { totalVisits: visits.length, destinations: new Set(visits.map((visit) => visit.destinationId)).size, countries: new Set(visits.map((visit) => visit.country).filter(Boolean)).size, cities: new Set(visits.map((visit) => visit.city).filter(Boolean)).size }; }
