# Habit Tracker Mobile App

A clean, feature-rich React Native habit tracking application built with TypeScript, local storage persistence, and streak analytics.

---

## 🚀 Features

### Completed Features

- **User Authentication**: User Registration (Name, Email, Phone, Password validation), Login, Local Session persistence, Auto-login, and Logout.
- **Habit Management (CRUD)**:
  - Create Habit with Name, Description, Frequency (Daily / Weekly with specific weekday selection), Start Date, and Target Completions per day.
  - Edit existing Habit configuration.
  - Delete Habit with custom modal confirmation and automatic log cleanup.
- **Tracking & Streak Analytics**:
  - Incremental daily completion checking and un-marking for the current day.
  - Pure calculation engine (`streak.ts`) computing **Current Streak**, **Longest Streak**, **30-Day Completion Rate (%)**, and **7-Day Visual History** status badges (`DONE`, `MISSED`, `NOT_SCHEDULED`).
- **Filtering & List Views**:
  - Filter habits by **Today**, **This Week**, and **All Habits**.
- **Local Data Persistence**: Local-first storage using `@react-native-async-storage/async-storage` (`@habit_tracker_users` and `@habit_tracker_active_session`).
- **UI & Experience**: Responsive layout, custom typography (BeVietnamPro), Lucide, react-native vector icons, custom toast notifications, custom confirmation popups, empty state screens, and smooth navigation transitions.

### Pending / Future Enhancements

- Push Notifications & Reminders for daily habit completions.
- Dark / Light Theme customization toggle.
- Cloud Backup & Synchronization with backend server.

---

## ⏱️ Approximate Time Spent

- **Design & Architecture Planning**: ~2 hour
- **Authentication & Navigation Setup**: ~2.5 hours
- **Habit Management & Storage Layer**: ~3 hours
- **Streak Analytics Engine & Math**: ~3 hours
- **UI Polish, Custom Components & Testing**: ~3 hours
- **Total Time Spent**: **~13.5 Hours**

---

## 🛠️ Setup & Installation Instructions

### Prerequisites

- Node.js (>= 22.11.0)
- npm or yarn
- Android Studio & Android SDK (for Android build)
- Xcode & CocoaPods (for iOS build on macOS)

### 1. Clone the Repository

```bash
git clone https://github.com/rohit1256/Habit-Tracker-App.git
cd Habit-Tracker-App
```

### 2. Install Dependencies

```bash
npm install
```

### 3. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 4. Run the Metro Bundler

```bash
npm start
```

### 5. Run the Application

#### Android:

```bash
npm run android
```

#### iOS:

```bash
npm run ios
```

---

## 📂 Project Architecture

```text
src/
├── assets/          # Fonts & static assets
├── components/      # Reusable UI components (Button, TextInput, HabitCard, Chip, Popup, Toast)
├── constants/       # App colors, fonts, spacing, routes
├── contexts/        # AuthContext (user session) & HabitContext (habits CRUD)
├── navigation/      # AuthNavigator, MainNavigator, AppNavigator
├── screens/         # LoginScreen, RegistrationScreen, HabitListScreen, CreateEditHabitScreen, HabitDetailScreen
├── services/        # AsyncStorage data access layer
├── theme/           # Global styles
├── types/           # TypeScript interfaces & enums
└── utility/         # Streak calculation math, date utils, UUID, validation helpers
```
