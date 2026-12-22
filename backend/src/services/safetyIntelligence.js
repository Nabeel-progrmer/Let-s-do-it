const SOURCES = {
  EU: { name: 'European Commission', url: 'https://digital-strategy.ec.europa.eu/en/policies/112' },
  UK: { name: 'GOV.UK', url: 'https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers' },
  US: { name: 'USAGov', url: 'https://www.usa.gov/report-crime' },
  PK: { name: 'Government of Pakistan / NCCIA', url: 'https://www.nccia.gov.pk/emergency.html' }
};

const COUNTRIES = [
  { code: 'US', name: 'United States', region: 'North America' }, { code: 'GB', name: 'United Kingdom', region: 'Europe' },
  { code: 'FR', name: 'France', region: 'Europe' }, { code: 'DE', name: 'Germany', region: 'Europe' },
  { code: 'IT', name: 'Italy', region: 'Europe' }, { code: 'ES', name: 'Spain', region: 'Europe' },
  { code: 'AU', name: 'Australia', region: 'Oceania' }, { code: 'CA', name: 'Canada', region: 'North America' },
  { code: 'JP', name: 'Japan', region: 'Asia' }, { code: 'PK', name: 'Pakistan', region: 'Asia' },
  { code: 'IN', name: 'India', region: 'Asia' }, { code: 'ZA', name: 'South Africa', region: 'Africa' }
];

const VERIFIED = {
  US: [{ category: 'general', label: 'Police, fire and ambulance', number: '911', source: SOURCES.US }],
  GB: [{ category: 'general', label: 'Police, fire and ambulance', number: '999', source: SOURCES.UK }, { category: 'general', label: 'European emergency number', number: '112', source: SOURCES.UK }],
  FR: [{ category: 'general', label: 'European emergency number', number: '112', source: SOURCES.EU }],
  DE: [{ category: 'general', label: 'European emergency number', number: '112', source: SOURCES.EU }],
  IT: [{ category: 'general', label: 'European emergency number', number: '112', source: SOURCES.EU }],
  ES: [{ category: 'general', label: 'European emergency number', number: '112', source: SOURCES.EU }],
  PK: [{ category: 'police', label: 'Police emergency', number: '15', source: SOURCES.PK }, { category: 'ambulance', label: 'Rescue / ambulance', number: '1122', source: SOURCES.PK }, { category: 'fire', label: 'Fire brigade', number: '16', source: { name: 'Punjab Police emergency helplines', url: 'https://www.punjabpolice.gov.pk/emergency_help' } }]
};

export function listCountries() { return COUNTRIES; }
export function emergencyFor(countryCode) {
  const country = COUNTRIES.find((item) => item.code === String(countryCode || '').toUpperCase());
  if (!country) return null;
  const entries = VERIFIED[country.code] || [];
  return { country, entries: entries.map((entry) => ({ ...entry, status: 'verified', verifiedAt: '2026-12-18' })), available: entries.length > 0, coverage: entries.length ? 'partial' : 'unavailable', unavailableReason: entries.length ? 'This catalog may not include every local or regional service.' : 'No verified number is available in the current safety catalog.' };
}
export function unavailableDirectory(countryCode, kind) {
  const result = emergencyFor(countryCode);
  if (!result) return null;
  return { country: result.country, kind, entries: [], available: false, status: 'unavailable', message: `No verified ${kind} information is available for this country.`, officialSources: [{ name: 'U.S. Department of State country information', url: 'https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages.html' }, { name: 'GOV.UK foreign travel advice', url: 'https://www.gov.uk/foreign-travel-advice' }] };
}
export function alerts() { return { available: false, status: 'unavailable', alerts: [], message: 'Live safety alerts are not configured. Do not treat this screen as a live warning service.', officialSources: [{ name: 'GOV.UK foreign travel advice', url: 'https://www.gov.uk/foreign-travel-advice' }, { name: 'U.S. State Department travel advisories', url: 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html' }] }; }
export function nearby() { return { available: false, status: 'unavailable', resources: [], message: 'Nearby emergency resources require a configured, verified place-data provider.' }; }
