# API Mocking Layer

Mock API layer using axios-mock-adapter for development without backend dependency.

## Quick Start

1. **Enable mocking:** Set in `.env`:
   ```bash
   EXPO_PUBLIC_USE_MOCK_API=true
   EXPO_PUBLIC_MOCK_DELAY=500
   ```

2. **Start app:** `yarn start`

3. **Disable mocking:** Set `EXPO_PUBLIC_USE_MOCK_API=false` or remove the variable

## Architecture

```
src/mocks/
├── index.ts          # Entry point & initialization
├── config.ts         # Configuration (delay, passthrough)
├── handlers/         # Endpoint handlers by feature
├── factories/        # Mock data generators
├── data/state.ts     # In-memory state
└── utils/            # Response helpers
```

## Available Endpoints (33 total)

### Auth (`/v1/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/v1/email/login` | Login with email/password |
| POST | `/v1/email/register` | Register new user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/v1/logout` | Logout |

### User (`/v1/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/v1/me` | Get current user |
| PATCH | `/v1/me` | Update user profile |

### Portfolio (`/api/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/portfolios` | List portfolios |
| GET | `/api/portfolios/:id` | Get portfolio by ID |
| GET | `/api/portfolios/:id/holdings` | Get holdings |
| GET | `/api/portfolios/:id/assets` | Get asset allocation |
| POST | `/api/portfolios` | Create portfolio |

### Stocks (`/api/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stocks/:symbol/quote` | Get stock quote |
| GET | `/api/stocks/:symbol/history` | Get price history |
| GET | `/api/stocks/search?q=` | Search stocks |
| GET | `/api/market/summary` | Market summary |

### KYC (`/api/kyc/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/kyc/onboarding/status` | Get onboarding status |
| PATCH | `/api/kyc/onboarding/status` | Update status flags |
| POST | `/api/kyc/customer-profile` | Submit customer profile |
| POST | `/api/kyc/investment-profile` | Submit investment profile |

### Cash (`/api/cash/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cash/bank-accounts` | List bank accounts |
| POST | `/api/cash/bank-accounts` | Add bank account |
| DELETE | `/api/cash/bank-accounts/:id` | Remove bank account |
| PUT | `/api/cash/bank-accounts/:id/default` | Set default account |
| GET | `/api/cash/payment-methods` | List payment methods |
| POST | `/api/cash/transfers` | Initiate transfer |
| GET | `/api/cash/transfers` | List pending transfers |
| GET | `/api/cash/balance` | Get cash balance |

### Orders (`/api/orders/`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders/preview` | Preview order with fees |
| POST | `/api/orders/review` | Review order before execution |
| POST | `/api/orders` | Execute order |
| GET | `/api/orders` | List orders (filterable by status/symbol) |
| GET | `/api/orders/:id` | Get order by ID |
| DELETE | `/api/orders/:id` | Cancel pending order |

## Test Credentials

| Email | Behavior |
|-------|----------|
| `any@email.com` | Successful login |
| `invalid@test.com` | Returns 401 |
| `existing@test.com` | Returns 409 on register |

## Common Scenarios

### Complete Onboarding Flow

1. Login → auto-generates user
2. Submit customer profile → `identityVerified = true`
3. Submit investment profile → `questionnaireCompleted = true`
4. Create transfer → `fundsDeposited = true`
5. Execute market order → `firstInvestmentMade = true`

### Reset Mock State

```typescript
import { mockState } from '@/mocks/data/state';
mockState.reset(); // Clears all in-memory mock state
```

### Access Mock Instance

```typescript
import { getMockInstance } from '@/mocks';
const mock = getMockInstance();
mock?.reset(); // Reset handlers but keep mock attached
```

## Adding New Handlers

1. Create factory in `factories/` extending `BaseFactory<T>`
2. Create handler in `handlers/` using `CommonErrors` for errors
3. Register in `handlers/index.ts` via `registerAllHandlers`
4. Update this README with new endpoints

## Gotchas

- Mock initializes BEFORE app renders (module-level side effect)
- State persists across navigation but resets on app restart (no AsyncStorage)
- `onNoMatch: 'passthrough'` lets unmocked endpoints hit the real API
- Restart app after changing `EXPO_PUBLIC_USE_MOCK_API`
- Cross-feature side effects: cash transfers advance KYC deposit step; filled orders advance KYC first-investment step
