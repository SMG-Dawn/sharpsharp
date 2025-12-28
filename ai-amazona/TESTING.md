# Testing Guide for GoDrop

This document describes the testing setup and how to run tests for the GoDrop e-commerce application.

## Testing Stack

- **Jest**: Unit and integration testing
- **React Testing Library**: Component testing
- **Playwright**: End-to-end (E2E) testing
- **GitHub Actions**: CI/CD automation

## Test Structure

```
ai-amazona/
├── __tests__/           # Unit and integration tests
│   ├── api/             # API route tests
│   ├── components/      # Component tests
│   └── lib/             # Utility function tests
├── e2e/                 # End-to-end tests
│   ├── homepage.spec.ts
│   ├── products.spec.ts
│   └── cart.spec.ts
└── .github/workflows/   # CI/CD workflows
    └── test.yml
```

## Running Tests

### Install Dependencies

First, install all dependencies including test dependencies:

```bash
npm install
```

### Unit Tests

Run all unit tests:

```bash
npm test
```

Run tests in watch mode (for development):

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

### E2E Tests

Run all E2E tests:

```bash
npm run test:e2e
```

Run E2E tests with UI mode (interactive):

```bash
npm run test:e2e:ui
```

### Run All Tests

Run both unit and E2E tests:

```bash
npm run test:all
```

### Linting

Run ESLint:

```bash
npm run lint
```

## Test Coverage

After running `npm run test:coverage`, view the coverage report:

```bash
open coverage/index.html
```

## Writing Tests

### Unit Tests

Unit tests are located in `__tests__/` directory. Example:

```typescript
// __tests__/lib/utils.test.ts
import { formatPrice } from '@/lib/utils'

describe('formatPrice', () => {
  it('should format price in GHS', () => {
    expect(formatPrice(100)).toContain('GHS')
  })
})
```

### Component Tests

Component tests use React Testing Library:

```typescript
// __tests__/components/product-card.test.tsx
import { render, screen } from '@testing-library/react'
import { ProductCard } from '@/components/ui/product-card'

test('renders product name', () => {
  render(<ProductCard product={mockProduct} />)
  expect(screen.getByText('Product Name')).toBeInTheDocument()
})
```

### E2E Tests

E2E tests use Playwright:

```typescript
// e2e/products.spec.ts
import { test, expect } from '@playwright/test'

test('should load products page', async ({ page }) => {
  await page.goto('/products')
  await expect(page.locator('h1')).toContainText('Products')
})
```

## CI/CD

Tests run automatically on:
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`

The CI pipeline includes:
1. Unit tests with coverage
2. E2E tests
3. Linting
4. Build verification

## Test Environment Variables

For local testing, create a `.env.test` file:

```env
DATABASE_URL=postgresql://test:test@localhost:5432/test
NEXTAUTH_SECRET=test-secret
NEXTAUTH_URL=http://localhost:3000
```

## Mocking

### Prisma Mocking

```typescript
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    product: {
      findMany: jest.fn(),
    },
  },
}))
```

### Next.js Router Mocking

The router is automatically mocked in `jest.setup.js`.

## Best Practices

1. **Test Behavior, Not Implementation**: Focus on what the component/function does, not how it does it.

2. **Use Descriptive Test Names**: Test names should clearly describe what is being tested.

3. **Keep Tests Isolated**: Each test should be independent and not rely on other tests.

4. **Mock External Dependencies**: Mock database calls, API calls, and external services.

5. **Test Edge Cases**: Include tests for error conditions, empty states, and boundary cases.

6. **Maintain Test Coverage**: Aim for at least 80% code coverage.

## Troubleshooting

### Tests Fail with "Cannot find module"

Run `npm install` to ensure all dependencies are installed.

### Prisma Client Errors

Generate Prisma client:
```bash
npx prisma generate
```

### Playwright Browser Not Found

Install Playwright browsers:
```bash
npx playwright install
```

### E2E Tests Timeout

Increase timeout in `playwright.config.ts` or check if the dev server is running.

## Continuous Integration

The GitHub Actions workflow (`.github/workflows/test.yml`) automatically:
- Runs on every push and PR
- Installs dependencies
- Generates Prisma client
- Runs all test suites
- Uploads coverage reports
- Verifies build

## Next Steps

- [ ] Add more API route tests
- [ ] Add more component tests
- [ ] Add authentication flow tests
- [ ] Add checkout flow E2E tests
- [ ] Add admin dashboard tests
- [ ] Set up test coverage reporting in CI


