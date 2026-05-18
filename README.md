# TEKO - Investment Platform Mobile App

React Native financial application for portfolio management, cryptocurrency trading, and wealth tracking. Built with Expo, TypeScript, and modern mobile architecture patterns.

**Version:** 1.0.0 | **Status:** Active Development (feat/sign-up) | **Last Updated:** 2026-02-04 | **Mock API:** Phase 02 Complete (Auth Integration Testing)

## Quick Start

### Prerequisites
- Node.js 18+
- Yarn package manager
- Expo CLI: `npm install -g @expo/cli`
- iOS/Android development environment (optional)

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn start

# Run on specific platform
yarn ios              # iOS simulator
yarn android          # Android emulator
yarn web              # Web browser
```

## Essential Commands

### Development
```bash
yarn start            # Start Expo dev server
yarn ios              # iOS simulator
yarn android          # Android emulator
yarn web              # Web browser
yarn lint             # Run ESLint
yarn test             # Run Jest tests (watch mode)
```

### Internationalization
```bash
yarn intl:extract      # Extract English translations only
yarn intl:extract:all  # Extract all locales (en, vie)
yarn intl:compile      # Compile catalogs
yarn intl:build        # Extract + compile (run after adding new text)
```

## Project Overview

TEKO is a comprehensive investment platform providing:

- **Authentication:** Phone/email login with OTP verification, token-based auth with refresh flow
- **KYC Onboarding:** 12-step know-your-customer flow (customer profile + investment questionnaire)
- **Cash Management:** Bank account registration, fund transfers via Viet QR or wire transfer with OTP verification
- **Market Discovery:** Real-time cryptocurrency and stock market data with detailed analytics
- **Portfolio Management:** Wealth tracking, asset allocation visualization, performance analytics with animated donut charts
- **Trading:** Order placement with review flow, buy/sell execution
- **Community:** Chat, sentiment analysis, friend investments tracking
- **Education:** Investment tutorials and learning modules (Academy tab)
- **Internationalization:** Full English and Vietnamese language support

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | React Native + Expo | 0.81.5, 54 |
| Language | TypeScript | 5.9.2 (strict) |
| Routing | Expo Router | 6.0.15 |
| State | Zustand | 5.0.1 |
| Data Fetching | TanStack Query | 5.61.3 |
| Charts | Shopify Skia + ECharts | 2.4.3 |
| i18n | Lingui | 5.6.0 |
| UI Components | Custom Component Library | — |
| Forms | React Hook Form + Zod | 7.54.2, 3.23.8 |

## Architecture

### Core Patterns

1. **Feature-Based Organization:** Self-contained feature modules (auth, home, market, portfolio, kyc)
2. **Atomic Design:** Reusable UI primitives (Box, Button, Text, TextField) with composition
3. **File-Based Routing:** Expo Router with route groups: `(auth)`, `(protected)`, `(tabs)`
4. **Singleton Services:** APIManager for centralized HTTP communication with automatic token injection
5. **Zustand + AsyncStorage:** Persistent state management for auth, preferences, KYC data

### Main Routes

```
/                          # Root (splash screen)
├── /choose-language       # Language selection
├── /(auth)/               # Authentication group
│   ├── /phone-number-login
│   ├── /sign-in
│   ├── /sign-up-email
│   ├── /confirm-otp
│   └── /(kyc)/           # KYC subgroup
│       ├── /customer-profile
│       ├── /investment-profile
│       └── /review-agreements
└── /(protected)/          # Authenticated routes
    ├── /(tabs)/          # Bottom tab navigation
    │   ├── /            (home)
    │   ├── /invest
    │   ├── /portfolio
    │   └── /academy
    └── /markets/
        ├── /[id]        (market detail)
        ├── /[id]/order  (place order)
        └── /[id]/review (confirm order)
```

### Data Flow

```
API ← APIManager (Singleton)
 ↓
Zustand Stores (auth, preferences, kyc)
 ↓
React Query Cache (financial data)
 ↓
React Components → Screens
```

## Key Features Status

| Feature | Status | Location |
|---------|--------|----------|
| Auth (login/signup/OTP) | ✅ Complete | `src/features/auth/` |
| KYC (12-step onboarding) | ✅ Complete | `src/features/kyc/` |
| Cash Management (7 screens) | ✅ Complete | `src/app/(protected)/cash/` |
| Home Screen | ✅ Complete | `src/features/home/` |
| Mock API Setup | ✅ Phase 03 | `src/mocks/` (Auth & User Handlers) |
| Sign-up API Integration | ✅ Phase 02 | `src/features/auth/hooks/` (Email Registration) |
| Market Detail Screen | 🔄 Phase 02 | `src/features/market/` |
| Portfolio Management | ✅ UI Layout | `src/features/portfolio/` |
| Order Management | ✅ UI Layout | `src/app/(protected)/markets/[id]/` |
| Academy (Education) | 🔄 Placeholder | `src/app/(protected)/(tabs)/` |

## Development Workflow

1. **Create Features:** Add feature module in `src/features/[name]/` with structure:
   - `components/` - Feature-specific UI components
   - `store/` - Zustand state management
   - `types/` - TypeScript definitions
   - `hooks/` - Custom React hooks

2. **Add Routes:** Create files in `src/app/` using Expo Router file-based routing

3. **Form Handling:** Use React Hook Form + Zod for validation in multi-step flows

4. **Styling:** Use theme tokens from `src/theme/` via `useTheme()` hook

5. **Translations:** Wrap text in `<Trans>` component, run `yarn intl:build`

## Important Files

- `src/app/_layout.tsx` - Root layout with all providers (QueryClient, i18n, Theme, Auth)
- `src/providers/AuthProvider.tsx` - Auth routing logic
- `src/managers/APIManager.ts` - HTTP client with token refresh and 401 handling
- `src/theme/` - Design tokens (colors, typography, spacing, shadows)
- `src/components/common/` - Reusable UI primitives (Box, Button, TextField)
- `CLAUDE.md` - Project-specific guidelines and conventions

## Configuration

### Environment Variables

Create `.env` file (see `.env.example`):

```bash
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_ENV=development
EXPO_PUBLIC_USE_MOCK_API=true              # Enable mock API (Phase 01)
EXPO_PUBLIC_MOCK_DELAY=500                 # Mock response delay in ms
```

**Mock API Setup:**
- Enable `EXPO_PUBLIC_USE_MOCK_API=true` to use axios-mock-adapter
- Mock API intercepts requests at axios layer (transparent to app)
- Falls through to real API if no mock handler registered
- Useful for development without backend dependency
- See `./docs/code-standards.md` - Mock Data Standards section

### Theme System

Access theme via React Navigation's `useTheme()` hook:

```typescript
import { useTheme } from '@react-navigation/native';

const { colors } = useTheme();
// Use colors: colors.background, colors.primary, etc.
```

## Documentation

See `./docs/` for comprehensive documentation:

- `project-overview-pdr.md` - Product requirements and business goals
- `code-standards.md` - Coding conventions and best practices
- `system-architecture.md` - Technical architecture and patterns
- `codebase-summary.md` - Complete codebase overview
- `project-roadmap.md` - Implementation progress and upcoming features
- `deployment-guide.md` - Build and deployment procedures
- `design-guidelines.md` - UI design system and component usage

## Troubleshooting

### Common Issues

**App won't start:**
```bash
yarn reset-project     # Reset to clean state
yarn install           # Reinstall dependencies
yarn start             # Restart dev server
```

**Translations missing:**
```bash
yarn intl:build        # Regenerate translation catalogs
```

**Build errors:**
```bash
rm -rf node_modules .yarn.lock    # Clean cache
yarn install
yarn start
```

## Key Design Decisions

1. **Zustand + AsyncStorage** - Lightweight, performant state with persistence
2. **Expo Router** - Modern file-based routing with type safety
3. **Custom Component Library** - Chakra UI-inspired system for consistency
4. **Feature-Based Organization** - Scalability and team collaboration
5. **Lingui i18n** - Code-based translation extraction for accuracy

## Performance Notes

- React Query: 30s stale time (reflects market volatility), 60s auto-refresh
- Memory: ~120MB typical usage
- Startup: ~3 seconds cold start, ~1 second warm start
- Charts: Shopify Skia for native rendering (high performance)

## Security

- HTTPS/TLS for all API communication
- Bearer token authentication with refresh flow
- Tokens stored securely via AsyncStorage with encryption at rest
- 401 errors trigger automatic token refresh with request queuing
- No credentials logged or exposed

## Support & Contact

For questions or issues:
- Check existing documentation in `./docs/`
- Review project CLAUDE.md for conventions
- Check scout reports in `./plans/reports/` for detailed catalogs

---

**Last Updated:** 2026-02-04 | **Branch:** feat/home | **Docs Version:** 1.3 | **Codebase:** 367+ files (6 new mock handler files)
