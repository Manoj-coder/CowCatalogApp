# Quick Start Guide

## 🚀 Getting Started

1. **Navigate to the project:**
   ```bash
   cd CowCatalogApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **For iOS (macOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start Metro bundler:**
   ```bash
   npm start
   ```

5. **Run on device/simulator:**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android
   ```

## 📱 App Features Overview

### Main Screen (Cow List)
- View all cows in a scrollable list
- Each card shows: Ear Tag, Sex, Pen, Status, Last Event Date
- Tap any cow to see details

### Search & Filters
- **Search Bar**: Type to search by ear tag number
- **Status Filter**: Tap chips to filter by Active, In Treatment, or Deceased
- **Pen Filter**: Tap pen names to filter by location
- Filters persist when navigating away and back

### Add Cow
- Tap "+ Add Cow" button
- Fill in required fields (Ear Tag, Sex, Pen, Status)
- Optional: Add weight
- Validation prevents duplicate ear tags and invalid data

### Cow Details
- View complete cow information
- See current weight and daily weight gain (if available)
- Scroll through timeline of events
- Events include: Weight Checks, Treatments, Moves, Deaths

## 🎯 Sample Data

The app initializes with 5 sample cows on first launch:
- TAG-001: Female, Pen A, Active
- TAG-002: Male, Pen B, Active
- TAG-003: Female, Pen A, In Treatment
- TAG-004: Female, Pen C, Active
- TAG-005: Male, Pen B, Deceased

## 💾 Data Storage

All data is stored locally using AsyncStorage:
- No internet connection required
- Data persists across app restarts
- Sample data loads automatically on first launch

## 🐛 Troubleshooting

**Metro bundler issues:**
```bash
npm start -- --reset-cache
```

**iOS build issues:**
```bash
cd ios && pod deintegrate && pod install && cd ..
```

**Android build issues:**
```bash
cd android && ./gradlew clean && cd ..
```

## 📝 Notes

- Built with React Native CLI (no Expo)
- Fully offline-capable
- TypeScript for type safety
- Clean, maintainable architecture
