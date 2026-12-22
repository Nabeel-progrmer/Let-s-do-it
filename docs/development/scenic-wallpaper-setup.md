# Scenic wallpaper setup

No credentials or paid image provider are required.

The initial catalog uses four original SVG illustrations in `frontend/public/wallpapers/`. They represent broad scenery categories—coast/ocean, city/culture, mountains/forest, and polar regions—and do not claim to depict a specific landmark. Add future imagery through `frontend/src/lib/wallpapers.js` only after recording its source, depicted location, and license.

Users can enter a country, city, or region, use the explicit “Use my location” action, move through wallpapers, randomize, clear the selected region, or disable dynamic wallpapers. Preferences are stored locally under `lets-do-it-wallpaper-preferences`; no precise GPS value is stored.

The app requests location only after a click. Permission denial, timeout, unsupported browsers, offline conditions, and broken assets retain a usable fallback.
