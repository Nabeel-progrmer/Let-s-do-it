# Destination intelligence architecture

Public destination discovery is separated into a provider layer (`destinationProvider.js`), REST controllers, and Next.js presentation. The current provider is a small curated seed catalog with provenance and freshness metadata on every record. It is intentionally finite and does not claim live availability, popularity, ratings, or external-provider freshness.

The service layer supports future verified providers without exposing provider credentials to the browser. Search, filters, pagination, detail lookup, comparison, and deterministic Travel DNA ranking all consume normalized destination records. Saved destinations store only the authenticated user id and stable destination id in MongoDB.

Coordinates are exposed for future map integration, but no map SDK or continuous location tracking is activated in MP-04.
