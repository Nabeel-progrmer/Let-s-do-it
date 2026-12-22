# Location and image privacy

- No geolocation request occurs during page load.
- Browser coordinates are converted in memory into a coarse region and are immediately discarded; they are not sent to image providers or persisted.
- Manual region text is bounded and stored locally only for wallpaper personalization.
- Wallpaper images are bundled local assets, not arbitrary user-controlled URLs or scraped hotlinks.
- Each catalog record includes source/licensing metadata; the initial records are original artwork created for Let’s Do It.
- The broken-image handler falls back to a bundled asset. It never redirects to an untrusted URL.
- The wallpaper toggle and clear action work for guests without account access.
- Reduced-motion preferences are respected through the global stylesheet.
