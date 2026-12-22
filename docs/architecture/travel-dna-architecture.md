# Travel DNA architecture

Travel DNA is an optional embedded subdocument on `User`, avoiding duplicate identity records. It stores only explicitly selected preferences, onboarding state, personalization opt-in, and an update timestamp. The existing user/session model remains the ownership boundary for every endpoint.

The deterministic engine compares interests, budget, and environments against a small clearly labeled sample catalog. Scores use configurable weights: interests 4, budget 3, environments 3, and pace reserved for future destination data. Each result includes the matched preference explanation. No live availability or invented destination intelligence is claimed.
