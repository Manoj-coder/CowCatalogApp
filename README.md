# 🐄 Cow Catalog App

A React Native mobile application for managing a catalog of cows with search, filtering, and detailed tracking capabilities.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technical Approach](#technical-approach)
- [Architecture](#architecture)
- [Design Decisions](#design-decisions)
- [Trade-offs](#trade-offs)
- [Offline Behavior](#offline-behavior)
- [Installation](#installation)
- [Project Structure](#project-structure)

## 🎯 Overview

This app was built as a take-home assignment for TELUS Agriculture & Consumer Goods. It demonstrates proficiency in React Native CLI (no Expo), clean architecture, and creating a smooth user experience.

## ✨ Features

### CA-01: Cow List Screen
- Displays all cows in a scrollable list
- Shows ear tag number, sex, pen, status, and last event date
- Clean card-based UI with status badges
- Empty state handling

### CA-02: Search and Filters
- **Search**: Real-time search by ear tag number
- **Status Filter**: Filter by Active, In Treatment, or Deceased
- **Pen Filter**: Filter by pen location
- **Persistent Filters**: Filters are saved and restored when returning to the list
- Horizontal scrollable filter chips for easy selection

### CA-03: Add Cow Form
- Form validation with clear error messages
- Required fields: ear tag (unique), sex, pen, status
- Optional field: weight (must be positive if provided)
- Real-time validation feedback
- Duplicate ear tag detection

### CA-04: Cow Detail Screen
- Complete cow information display
- Current weight and daily weight gain calculation
- Timeline of recent events with icons
- Event types: Weight Check, Treatment, Moved, Death
- Visual timeline with event descriptions

## 🏗 Technical Approach

### Technology Stack
- **React Native 0.76.5** (CLI, no Expo)
- **TypeScript** for type safety
- **React Navigation** (Stack Navigator) for navigation
- **AsyncStorage** for local data persistence
- **React Hooks** for state management

### Architecture Pattern
The app follows a **layered architecture**:

1. **Presentation Layer**: Screens and Components
2. **Business Logic Layer**: Custom hooks and utilities
3. **Data Layer**: Storage utilities with AsyncStorage

This separation ensures:
- Easy testing
- Maintainability
- Reusability
- Clear responsibilities

## 📐 Architecture

```
src/
├── components/          # Reusable UI components
│   ├── CowListItem.tsx
│   ├── SearchBar.tsx
│   └── FilterChips.tsx
├── screens/            # Screen components
│   ├── CowListScreen.tsx
│   ├── AddCowScreen.tsx
│   └── CowDetailScreen.tsx
├── storage/            # Data persistence layer
│   └── cowStorage.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── theme/              # Design system
    ├── colors.ts
    └── spacing.ts
```

## 🎨 Design Decisions

### 1. **Local Storage Only**
- **Decision**: Use AsyncStorage for all data persistence
- **Rationale**: Requirement specified no backend needed. AsyncStorage provides reliable local storage that persists across app restarts.
- **Benefit**: Fully offline-capable, fast data access, no network dependency

### 2. **Sample Data Initialization**
- **Decision**: Initialize app with sample data on first launch
- **Rationale**: Provides immediate value for testing and demonstration
- **Implementation**: Checks if data exists before initializing to avoid overwriting user data

### 3. **Filter Persistence**
- **Decision**: Save filters to AsyncStorage and restore on app return
- **Rationale**: Improves UX by maintaining user's filter context
- **Benefit**: Users don't lose their filter settings when navigating away

### 4. **Real-time Search**
- **Decision**: Search updates as user types
- **Rationale**: Immediate feedback improves user experience
- **Trade-off**: Slightly more re-renders, but acceptable for small datasets

### 5. **Form Validation**
- **Decision**: Client-side validation with clear error messages
- **Rationale**: Immediate feedback, prevents invalid data entry
- **Implementation**: Validates on blur/change, shows inline errors

### 6. **Timeline Visualization**
- **Decision**: Visual timeline with icons for events
- **Rationale**: Makes event history easy to scan and understand
- **Benefit**: Better UX than plain list

### 7. **Daily Weight Gain Calculation**
- **Decision**: Calculate from last two weight check events
- **Rationale**: Provides valuable insight for tracking cow health
- **Implementation**: Only shows if sufficient data exists

## ⚖️ Trade-offs

### 1. **No Data Editing**
- **Trade-off**: Cannot edit existing cows (per requirements)
- **Impact**: Users must delete and recreate if data is wrong
- **Mitigation**: Clear validation on creation prevents most errors

### 2. **No Event Creation UI**
- **Trade-off**: Events are created automatically (e.g., on cow creation)
- **Impact**: Limited event tracking capabilities
- **Rationale**: Requirements focused on catalog browsing, not event management

### 3. **Simple Search**
- **Trade-off**: Search only by ear tag, not by other fields
- **Impact**: Less flexible search
- **Rationale**: Ear tag is the primary identifier, most common use case

### 4. **No Pagination**
- **Trade-off**: All cows loaded at once
- **Impact**: Could be slow with thousands of cows
- **Mitigation**: Acceptable for typical farm sizes (< 1000 cows)
- **Future**: Could add pagination if needed

### 5. **No Image Support**
- **Trade-off**: No photos of cows
- **Impact**: Less visual identification
- **Rationale**: Requirements didn't specify, focused on core functionality

### 6. **No Export/Import**
- **Trade-off**: Data stays on device
- **Impact**: Cannot backup or transfer data
- **Future**: Could add CSV export/import feature

## 📱 Offline Behavior

### Implementation Strategy

The app is **fully offline-capable**:

1. **Data Storage**: All data stored locally using AsyncStorage
   - Cows stored in `@cow_catalog_cows`
   - Events stored in `@cow_catalog_events`
   - Filters stored in `@cow_catalog_filters`

2. **No Network Calls**: Zero network dependencies
   - No API calls
   - No remote data fetching
   - No sync mechanisms

3. **Data Persistence**: 
   - Data persists across app restarts
   - Survives device reboots
   - Cleared only on app uninstall or explicit clear

4. **Initialization**:
   - On first launch, sample data is initialized
   - Subsequent launches use existing data
   - No data loss unless explicitly cleared

### Offline Capabilities

✅ **Full Functionality Offline**:
- View all cows
- Search and filter
- Add new cows
- View cow details
- See event timeline

✅ **Data Integrity**:
- Unique ear tag validation prevents duplicates
- Form validation ensures data quality
- Automatic event creation on cow creation

✅ **Performance**:
- Fast local data access
- No network latency
- Instant search/filter results

### Limitations

⚠️ **No Multi-Device Sync**: Data is device-specific
⚠️ **No Cloud Backup**: Data loss if device is lost/damaged
⚠️ **No Collaboration**: Multiple users cannot share data

These limitations are acceptable for the assignment scope and could be addressed in production with a backend API.

## 🚀 Installation

### Prerequisites

- Node.js (v18 or higher)
- React Native development environment:
  - **iOS**: Xcode and CocoaPods (macOS only)
  - **Android**: Android Studio and Android SDK

### Steps

1. **Install dependencies:**
```bash
npm install
```

2. **Install iOS dependencies (macOS only):**
```bash
cd ios && pod install && cd ..
```

3. **Run the app:**

For iOS:
```bash
npm run ios
```

For Android:
```bash
npm run android
```

## 📁 Project Structure

```
CowCatalogApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CowListItem.tsx  # Cow list item card
│   │   ├── SearchBar.tsx    # Search input component
│   │   └── FilterChips.tsx  # Filter selection chips
│   ├── screens/            # Screen components
│   │   ├── CowListScreen.tsx    # Main list screen
│   │   ├── AddCowScreen.tsx     # Add cow form
│   │   └── CowDetailScreen.tsx  # Cow detail view
│   ├── storage/            # Data persistence
│   │   └── cowStorage.ts    # AsyncStorage utilities
│   ├── types/              # TypeScript types
│   │   └── index.ts        # Type definitions
│   └── theme/              # Design system
│       ├── colors.ts       # Color palette
│       └── spacing.ts      # Spacing & typography
├── App.tsx                 # Main app component
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## 🧪 Testing Considerations

While no automated tests are included (per assignment scope), the app is structured for easy testing:

- **Storage layer**: Can be mocked for unit tests
- **Components**: Pure components, easy to test
- **Hooks**: Business logic separated, testable
- **Types**: TypeScript provides compile-time safety

## 📝 Future Enhancements

If this were a production app, I would consider:

1. **Backend Integration**: API for multi-device sync
2. **Image Support**: Photos for each cow
3. **Advanced Search**: Search by multiple fields
4. **Export/Import**: CSV/JSON data export
5. **Analytics**: Track app usage patterns
6. **Offline Queue**: Queue actions when offline, sync when online
7. **Data Validation**: More robust validation rules
8. **Accessibility**: Screen reader support, better contrast
9. **Internationalization**: Multi-language support
10. **Performance**: Virtualized lists for large datasets

## 👨‍💻 Author

Built as a take-home assignment demonstrating React Native skills, clean architecture, and attention to UX.

## 📄 License

This project is a demonstration/assignment project.
