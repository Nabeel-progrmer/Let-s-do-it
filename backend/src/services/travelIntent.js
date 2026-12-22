const intents = [
  ['budget_analysis', /(budget|expense|spend|cost|afford|remaining|overbudget)/],
  ['trip_review', /(itinerary|schedule|overlap|realistic|route|plan|trip)/],
  ['destination_research', /(destination|where|place|attraction|compare|season|culture|transport)/],
  ['weather', /(weather|forecast|temperature|rain|wind|climate)/],
  ['safety', /(safety|emergency|police|ambulance|fire|danger|advisory)/],
  ['preparation', /(pack|packing|checklist|prepare|documents|visa|entry)/],
  ['memory_and_preferences', /(prefer|like|style|memory|remember|travel dna|recommend)/]
];

export function classifyTravelIntent(question = '') {
  const text = String(question).toLowerCase();
  const matches = intents.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
  return { primary: matches[0] || 'general_travel', secondary: matches.slice(1), confidence: matches.length ? 'keyword-supported' : 'general' };
}
