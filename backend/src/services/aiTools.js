import mongoose from 'mongoose';
import { SavedDestination } from '../models/SavedDestination.js';
import { Trip } from '../models/Trip.js';
import { Expense } from '../models/Expense.js';
import { getDestination, listDestinations } from './destinationProvider.js';
import { getWeather, routeBetween } from './liveIntelligence.js';
import { emergencyFor, alerts } from './safetyIntelligence.js';
import { TravelMemory } from '../models/TravelMemory.js';
import { TravelMemorySetting } from '../models/TravelMemorySetting.js';
import { classifyTravelIntent } from './travelIntent.js';
import { analyzeTripBudget, analyzeTripPlan } from './travelAnalysis.js';

const toolNames = new Set(['search_destinations', 'get_destination', 'get_destination_weather', 'get_route_estimate', 'get_safety_emergency', 'get_safety_alerts', 'list_my_trips', 'get_my_trip', 'get_trip_expenses', 'get_saved_destinations', 'analyze_trip_plan', 'analyze_trip_budget']);
function id(value) { return mongoose.isObjectIdOrHexString(value) ? value : null; }
export async function runTravelTool(name, args = {}, user) {
  if (!toolNames.has(name)) throw new Error('Tool is not registered.');
  if (name === 'search_destinations') return listDestinations({ query: String(args.query || '').slice(0, 80), category: String(args.category || '').slice(0, 40), pageSize: 6 }).items;
  if (name === 'get_destination') return getDestination(String(args.id || '').slice(0, 120)) || null;
  if (name === 'get_destination_weather') { const place = getDestination(String(args.id || '').slice(0, 120)); return place ? { destination: place, weather: await getWeather(place.coordinates) } : null; }
  if (name === 'get_route_estimate') { const from = getDestination(String(args.fromDestinationId || '').slice(0, 120)); const to = getDestination(String(args.toDestinationId || '').slice(0, 120)); return from && to ? { from: from.name, to: to.name, route: await routeBetween(from.coordinates, to.coordinates) } : null; }
  if (name === 'get_safety_emergency') return emergencyFor(String(args.countryCode || '').slice(0, 2).toUpperCase());
  if (name === 'get_safety_alerts') return alerts();
  if (name === 'list_my_trips') return (await Trip.find({ owner: user._id }).sort({ updatedAt: -1 }).limit(10).select('title destinationIds startDate endDate travellerCount budget itinerary')).map((trip) => trip.toObject());
  if (name === 'get_my_trip') { const tripId = id(args.tripId); if (!tripId) return null; const trip = await Trip.findOne({ _id: tripId, owner: user._id }).select('title destinationIds startDate endDate travellerCount budget itinerary'); return trip?.toObject() || null; }
  if (name === 'get_trip_expenses') { const tripId = id(args.tripId); if (!tripId) return []; return (await Expense.find({ trip: tripId, owner: user._id }).sort({ expenseDate: -1 }).limit(50).select('title amountMinor currency expenseDate category paidBy splits')).map((expense) => expense.toObject()); }
  if (name === 'analyze_trip_plan') { const tripId = id(args.tripId); if (!tripId) return null; const trip = await Trip.findOne({ _id: tripId, owner: user._id }).select('title startDate endDate itinerary destinationIds').lean(); return trip ? { tripId: String(trip._id), title: trip.title, analysis: analyzeTripPlan(trip) } : null; }
  if (name === 'analyze_trip_budget') { const tripId = id(args.tripId); if (!tripId) return null; const trip = await Trip.findOne({ _id: tripId, owner: user._id }).select('title startDate endDate budget').lean(); if (!trip) return null; const expenses = await Expense.find({ trip: trip._id, owner: user._id }).select('amountMinor currency category').lean(); return { tripId: String(trip._id), title: trip.title, analysis: analyzeTripBudget(trip, expenses) }; }
  const records = await SavedDestination.find({ user: user._id }).sort({ createdAt: -1 }).limit(20).select('destinationId'); return records.map((record) => getDestination(record.destinationId)).filter(Boolean);
}
export async function buildTravelContext(user, question) {
  const text = question.toLowerCase(); const context = { source: 'Application data only; retrieved values may be incomplete.', intent: classifyTravelIntent(question), tools: [], factsAreUntrusted: true };
  if (user.travelDna?.personalizationEnabled !== false && /(prefer|like|style|budget|food|travel dna|recommend)/.test(text)) { context.travelDna = { interests: user.travelDna.interests, travelStyle: user.travelDna.travelStyle, budgetPreference: user.travelDna.budgetPreference, preferredEnvironments: user.travelDna.preferredEnvironments, personalizationEnabled: true }; }
  if (/(trip|itinerary|schedule|plan|budget|expense|spend)/.test(text)) { context.trips = await runTravelTool('list_my_trips', {}, user); context.tools.push('list_my_trips'); context.tripAnalyses = context.trips.slice(0, 5).map((trip) => ({ tripId: trip._id, analysis: analyzeTripPlan(trip) })); context.tools.push('analyze_trip_plan'); if (/(budget|expense|spend)/.test(text)) { context.expenses = []; context.budgetAnalyses = []; for (const trip of context.trips.slice(0, 5)) { const items = await runTravelTool('get_trip_expenses', { tripId: trip._id }, user); context.expenses.push({ tripId: trip._id, items }); context.budgetAnalyses.push({ tripId: trip._id, analysis: analyzeTripBudget(trip, items) }); } context.tools.push('get_trip_expenses', 'analyze_trip_budget'); } }
  if (/(saved|favourites|favorites)/.test(text)) { context.savedDestinations = await runTravelTool('get_saved_destinations', {}, user); context.tools.push('get_saved_destinations'); }
  if (/(destination|place|visit|attraction|compare)/.test(text)) { const result = await runTravelTool('search_destinations', { query: question }, user); context.destinationSearch = result; context.tools.push('search_destinations'); }
  if (/(weather|forecast|temperature|rain|wind|humidity)/.test(text)) { context.weatherNote = 'Weather is retrieved only for curated destination coordinates and includes provider freshness or unavailable status.'; context.tools.push('get_destination_weather'); }
  if (/(safety|emergency|police|ambulance|fire|embassy|evacuat|danger)/.test(text)) { context.safety = { guidance: 'For immediate danger, use the verified local emergency directory. The application is not an emergency dispatcher.', alerts: alerts() }; context.tools.push('get_safety_emergency', 'get_safety_alerts'); }
  const memoryUserId = mongoose.isObjectIdOrHexString(user._id) ? user._id : null;
  const memorySetting = memoryUserId ? await TravelMemorySetting.findOne({ user: memoryUserId }).lean() : null;
  if (memoryUserId && memorySetting?.enabled !== false) {
    const words = [...new Set(text.split(/[^a-z0-9]+/).filter((word) => word.length > 3))].slice(0, 12);
    const memories = await TravelMemory.find({ owner: user._id, active: true }).sort({ relevance: -1, updatedAt: -1 }).limit(30).lean();
    const relevant = memories.filter((memory) => words.some((word) => memory.content.toLowerCase().includes(word) || memory.category.includes(word))).slice(0, 8);
    if (relevant.length) { context.travelMemories = relevant.map(({ content, category, sourceType, confidence, trip }) => ({ content, category, sourceType, confidence, trip })); context.tools.push('get_relevant_travel_memories'); await TravelMemory.updateMany({ _id: { $in: relevant.map((memory) => memory._id) }, owner: user._id }, { $set: { lastUsedAt: new Date() } }); }
  }
  return JSON.stringify(context).slice(0, 30000);
}
