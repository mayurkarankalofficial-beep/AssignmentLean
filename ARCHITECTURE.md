# Architecture Documentation

## Overview

This document describes the architecture and design patterns used in the Sauce Labs automated test suite.

## Design Patterns

### 1. Page Object Model (POM)

The framework uses the Page Object Model design pattern to:
- Separate test logic from page-specific code
- Improve code reusability and maintainability
- Reduce code duplication
- Make tests more readable

#### Structure

```
BasePage (Abstract)
    │
    ├── LoginPage
    ├── InventoryPage
    ├── CartPage
    ├── CheckoutPage
    ├── CheckoutOverviewPage
    └── CheckoutCompletePage
```

#### BasePage

Contains common functionality shared across all pages:

```typescript
class BasePage {
  - page: Page
  + goto(url: string): Promise<void>
  + waitForPageLoad(): Promise<void>
  + getCurrentUrl(): Promise<string>
  + getTitle(): Promise<string>
  + takeScreenshot(name: string): Promise<void>
}
```

#### Page Object Example

```typescript
class LoginPage extends BasePage {
  // Locators
  - usernameInput: Locator
  - passwordInput: Locator
  - loginButton: Locator
  
  // Actions
  + navigate(): Promise<void>
  + login(username, password): Promise<void>
  + getErrorMessage(): Promise<string>
}
```

### 2. Test Organization

Tests are organized using Playwright's test structure:

```typescript
test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup
  });

  test('Test Case 1', async () => {
    await test.step('Step 1', async () => {
      // Actions and assertions
    });
  });
});
```

## Layer Architecture

### 1. Test Layer (`tests/`)

**Responsibility**: Define test scenarios and assertions

**Contents**:
- Test specifications
- Test data
- Test setup and teardown
- Assertions and validations

**Example**:
```typescript
test('should complete checkout', async () => {
  await loginPage.login('user', 'pass');
  const products = await inventoryPage.addRandomProductsToCart(3);
  expect(products).toHaveLength(3);
});
```

### 2. Page Object Layer (`pages/`)

**Responsibility**: Encapsulate page interactions

**Contents**:
- Element locators
- Page-specific actions
- Helper methods
- Page state queries

**Example**:
```typescript
class InventoryPage {
  async addRandomProductsToCart(count: number) {
    // Implementation
  }
}
```

### 3. Configuration Layer

**Responsibility**: Framework configuration

**Files**:
- `playwright.config.ts`: Test execution settings
- `tsconfig.json`: TypeScript compiler options
- `package.json`: Dependencies and scripts

## Data Flow

```
Test Execution Flow:
1. Test Runner (Playwright) starts
2. Reads playwright.config.ts
3. Initializes browser context
4. Executes test specifications
5. Page objects interact with browser
6. Assertions validate results
7. Reports are generated
```

## Component Interactions

```
┌─────────────────────────────────────────────────┐
│           Test Specifications                   │
│  (tests/checkout.spec.ts, example.spec.ts)     │
└────────────────┬────────────────────────────────┘
                 │ uses
                 ▼
┌─────────────────────────────────────────────────┐
│         Page Object Models (POM)                │
│  (LoginPage, InventoryPage, CartPage, etc.)    │
└────────────────┬────────────────────────────────┘
                 │ extends
                 ▼
┌─────────────────────────────────────────────────┐
│              BasePage                           │
│  (Common methods and properties)                │
└────────────────┬────────────────────────────────┘
                 │ uses
                 ▼
┌─────────────────────────────────────────────────┐
│         Playwright API                          │
│  (Browser automation, locators, actions)        │
└─────────────────────────────────────────────────┘
```

## Key Design Decisions

### 1. TypeScript Over JavaScript

**Rationale**:
- Type safety prevents runtime errors
- Better IDE support (IntelliSense)
- Easier refactoring
- Self-documenting code

### 2. Locator Strategy

Using Playwright's recommended strategies:
1. Data attributes (`data-test="...")`) - Most reliable
2. User-facing attributes (text, labels)
3. CSS selectors (as fallback)

**Example**:
```typescript
// Preferred: Data attribute
page.locator('[data-test="username"]')

// Acceptable: User-facing
page.locator('text=Add to cart')

// Last resort: CSS
page.locator('.inventory_item_name')
```

### 3. Random Product Selection

Implemented in `InventoryPage.addRandomProductsToCart()`:

**Rationale**:
- Tests real-world scenarios
- Prevents test brittleness
- Ensures any product can be purchased
- Better test coverage

**Algorithm**:
```typescript
1. Get total product count
2. Generate N unique random indices
3. For each index:
   - Get product element
   - Extract product name
   - Click "Add to cart"
   - Store product name
4. Return selected products
```

### 4. Assertion Strategy

Multiple assertion levels:

**Page Load Assertions**:
```typescript
await expect(page.locator('.title')).toBeVisible();
```

**Data Assertions**:
```typescript
expect(products).toHaveLength(3);
```

**Business Logic Assertions**:
```typescript
expect(await orderComplete()).toBe(true);
```

### 5. Test Independence

Each test is independent:
- No shared state between tests
- Each test starts with clean browser context
- Login happens in each test (or beforeEach)
- Tests can run in any order

## Configuration Architecture

### playwright.config.ts

```typescript
{
  testDir: './tests',           // Where tests are located
  timeout: 60000,               // Max test duration
  fullyParallel: true,          // Run tests in parallel
  retries: 0,                   // Retry count (2 on CI)
  workers: undefined,           // Parallel workers (1 on CI)
  
  reporter: [                   // Multiple reporters
    'html',                     // Interactive HTML report
    'json',                     // Machine-readable
    'junit',                    // CI/CD compatible
    'list'                      // Console output
  ],
  
  use: {
    baseURL: '...',            // Application URL
    trace: 'retain-on-failure', // Debug traces
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  
  projects: [                   // Multi-browser testing
    { name: 'chromium' },
    { name: 'firefox' },
    { name: 'webkit' }
  ]
}
```

## Test Execution Flow

### 1. Initialization Phase

```
1. Read configuration
2. Initialize test runner
3. Set up reporters
4. Create browser contexts
```

### 2. Execution Phase

```
For each test:
  1. Create new page
  2. Run beforeEach hooks
  3. Execute test steps
  4. Capture screenshots/videos on failure
  5. Run afterEach hooks
  6. Close page
```

### 3. Reporting Phase

```
1. Aggregate test results
2. Generate HTML report
3. Export JSON results
4. Create JUnit XML
5. Display summary
```

## Error Handling

### Automatic Retries

Playwright automatically retries:
- Element interactions (until timeout)
- Assertions (with soft assertions)
- Tests (if configured)

### Screenshot on Failure

```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

### Trace Collection

```typescript
use: {
  trace: 'retain-on-failure',
}
```

View trace:
```bash
npx playwright show-trace trace.zip
```

## Scalability Considerations

### Parallel Execution

Tests run in parallel by default:

```typescript
fullyParallel: true,
workers: process.env.CI ? 1 : undefined
```

### Test Sharding

For large test suites:

```bash
npx playwright test --shard=1/4  # Run 1st quarter
npx playwright test --shard=2/4  # Run 2nd quarter
```

### Resource Management

- Browser contexts are isolated
- Each test gets fresh state
- Automatic cleanup after tests

## Security Considerations

### Credential Management

Credentials in tests (demo site only):

```typescript
const credentials = {
  username: 'standard_user',
  password: 'secret_sauce'
};
```

**For real applications**:
- Use environment variables
- Integrate with secret management
- Never commit credentials

### Data Privacy

- No personal data in tests
- Test data is generated
- Screenshots don't contain sensitive info

## Maintenance Guidelines

### Adding New Pages

1. Create new page object in `pages/`
2. Extend `BasePage`
3. Define locators
4. Implement actions
5. Add helper methods

### Adding New Tests

1. Create test file in `tests/`
2. Import required page objects
3. Write test scenario
4. Add assertions
5. Document test purpose

### Updating Locators

When UI changes:
1. Update only the page object
2. Tests remain unchanged
3. Run tests to verify

## Performance Optimization

### Best Practices

1. **Use Auto-waiting**: Playwright waits automatically
2. **Parallel Execution**: Enable for faster runs
3. **Reuse Contexts**: When possible
4. **Optimize Assertions**: Use specific matchers
5. **Lazy Loading**: Load pages only when needed

### Metrics

Track these metrics:
- Test execution time
- Flakiness rate
- Coverage percentage
- Failure patterns

## Extensibility

### Adding Custom Utilities

Create `utils/` directory:

```typescript
// utils/helpers.ts
export class TestDataGenerator {
  static generateCheckoutInfo() {
    return {
      firstName: faker.name.firstName(),
      lastName: faker.name.lastName(),
      postalCode: faker.address.zipCode()
    };
  }
}
```

### Adding Custom Reporters

```typescript
// reporters/custom-reporter.ts
export default class CustomReporter {
  onTestEnd(test, result) {
    // Custom reporting logic
  }
}
```

## Future Enhancements

Potential improvements:
1. API test integration
2. Visual regression testing
3. Accessibility testing
4. Performance testing
5. Database validation
6. Email verification
7. Mobile browser testing
8. Cross-environment testing

## Conclusion

This architecture provides:
- Maintainable test code
- Scalable framework
- Clear separation of concerns
- Easy extensibility
- Comprehensive reporting
- Robust error handling

The design follows industry best practices and Playwright recommendations for production-ready test automation.

