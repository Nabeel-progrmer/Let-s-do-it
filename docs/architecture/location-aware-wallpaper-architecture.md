# Location-aware wallpaper architecture

MP-10 adds one reusable client component: `WallpaperExperience`.

- `wallpapers.js` is a provider-neutral catalog interface containing verified metadata and original local artwork.
- The catalog is intentionally small; only the selected SVG is requested by the browser.
- A deterministic hash of the selected region and the browser's local calendar date chooses the daily wallpaper.
- Manual next/previous and randomize actions are transient overrides; normal navigation does not rotate the image.
- A region is selected manually or inferred coarsely after an explicit browser-location action. Precise coordinates are discarded immediately.
- The home hero is the primary placement. The component supports compact placement later without duplicating engine logic.
