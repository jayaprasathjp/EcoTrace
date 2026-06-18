# EcoTrace 🌿

EcoTrace is a highly optimized, interactive, rule-based Single Page Application (SPA) designed to help individuals understand, track, and reduce their carbon footprint through simple actions and personalized insights. It calculates real-time emissions and generates actionable plans entirely client-side, ensuring perfect privacy and zero data leakage.

## Features ✨

- **Onboarding Profiling**: Establishes a baseline user profile (Diet, Commute).
- **Real-Time Tracker**: Dynamic sliders for electricity (kWh), petrol (Liters), and LPG (kg) with immediate footprint calculation.
- **Danger Zone Alerts**: Warns users when their CO₂ footprint exceeds sustainable thresholds.
- **Impact Analytics**: Visualizes emissions breakdown with interactive charts and translates CO₂ into "real-world" context (e.g., equivalent mature trees needed for offset).
- **Deterministic Action Engine**: Generates personalized, rule-based reduction strategies based strictly on user input.
- **Privacy-First**: 100% client-side execution. Zero external API calls, meaning zero data leakage.

## Tech Stack 🛠️

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/)

## Architecture Highlights 🏗️

- **Performance**: Heavy use of `React.lazy`, `Suspense`, `React.memo`, `useMemo`, and `useCallback` to minimize bundle sizes and eliminate unnecessary re-renders.
- **Code Quality**: Strict separation of concerns (e.g., individual Tab components, abstracted UI constants) and a fully linted, 0-warning codebase.
- **Accessibility**: Perfect semantic HTML, ARIA attributes, keyboard navigation, and high contrast contrast compliance on all interactive elements.

## Installation & Setup 🚀

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd EcoTrace
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Run Tests**:

   ```bash
   npm run test
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

## Folder Structure 📁

```
src/
├── components/
│   ├── UI.jsx                # Reusable presentation components
│   └── tabs/                 # Lazy-loaded tab sections
│       ├── OnboardingTab.jsx
│       ├── TrackerTab.jsx
│       ├── AnalyticsTab.jsx
│       ├── ActionPlanTab.jsx
│       └── index.js
├── hooks/
│   └── useEcoState.js        # Centralized, deterministic state management
├── utils/
│   └── constants.js          # App-wide magic numbers & configuration
├── App.jsx                   # Main routing & layout wrapper
├── App.css                   # Custom global animations and CSS
└── index.css                 # Tailwind directives
```

## Security & Privacy 🔒

**Zero Data Leakage / Privacy-First Client Execution**
This application does not make any external network requests. All algorithms, thresholds, and calculations exist statically within the bundled JavaScript. User footprint data never leaves their local device.
