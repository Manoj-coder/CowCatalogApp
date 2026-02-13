# Cow Catalog App

React Native (CLI, no Expo) app for the TELUS Agriculture & Consumer Goods take-home. Browse a list of cows, search and filter by tag/status/pen, add new cows, and view details with an event timeline. All data is stored locally—no backend.

**Deliverables:** GitHub repo link and a 2–4 minute demo video (list, search/filters, detail) can be added here when ready.

---

## What’s in the app

- **List:** Ear tag, sex, pen, status, last event date per row. “+ Add Cow” opens the form.
- **Search & filters:** Search by ear tag; filter by status (Active, In Treatment, Deceased) and pen. Filters are saved and restored when you come back to the list.
- **Add cow:** Form with required ear tag (unique), sex, pen, status (default Active) and optional weight. Saves locally; if weight is set, one “Weight Check” event is created for the timeline.
- **Detail:** Tag, sex, pen, status, weight, daily weight gain (when there are enough weight events), and a timeline of recent events.

---

## Approach and design

- **Stack:** React Native CLI, TypeScript, React Navigation stack, AsyncStorage.
- **Structure:** Screens use reusable components (atoms → molecules → organisms) and a shared theme. One storage module (`cowStorage.ts`) handles all reads/writes so the UI stays simple and storage can be swapped or mocked.
- **Data:** Cows and events in AsyncStorage. No network. Sample data is loaded on first launch if storage is empty; after that, only user data is used.
- **Filters:** Current search and selected status/pen are written to AsyncStorage on change and read back on app start and when returning to the list.

---

## Trade-offs

- No edit or delete (per requirements).
- Events come from sample data and the initial weight check on add; no UI to add more events.
- Search is by ear tag only; status and pen are filters.
- All cows loaded in memory (no pagination)—fine for typical catalog size.
- Data is device-only (no sync or export).

---

## Offline behavior

The app is built to work fully offline. Everything is in AsyncStorage (`@cow_catalog_cows`, `@cow_catalog_events`, `@cow_catalog_filters`). There are no API calls. List, search, filters, add cow, and detail/timeline all work without a connection. Data persists across restarts; it’s only lost on uninstall or if app data is cleared. The downside is no sync or backup—data stays on the device.

---

## Run the app

Node 20+, React Native CLI (Xcode/CocoaPods for iOS, Android Studio for Android).

```bash
npm install
cd ios && pod install && cd ..
npm run ios
# or
npm run android
```

Project layout: `src/screens` (list, add, detail), `src/components` (atoms, molecules, organisms), `src/storage/cowStorage.ts`, `src/theme`, `src/types`.
