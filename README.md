# Sauce Labs Demo - Automated Test Suite

A comprehensive automated test suite for the [Sauce Labs Demo Website](https://www.saucedemo.com/) built using **Playwright** with **TypeScript**.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Test Coverage](#test-coverage)
- [Page Object Model](#page-object-model)
- [CI/CD Integration](#cicd-integration)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## Overview

This test automation framework provides end-to-end testing for the Sauce Labs demo e-commerce website. It demonstrates best practices in test automation including:

- Page Object Model (POM) design pattern
- TypeScript for type safety
- Comprehensive test coverage
- Detailed reporting with screenshots and videos
- Cross-browser testing support
- Reusable and maintainable code structure

## Features

- **End-to-End Testing**: Complete customer checkout flow from login to order completion
- **Random Product Selection**: Tests select 3 random items for realistic scenarios
- **Robust Assertions**: Comprehensive verification at each step
- **Page Object Model**: Clean separation of test logic and page interactions
- **Multi-Browser Support**: Tests run on Chromium, Firefox, and WebKit
- **Rich Reporting**: HTML reports with screenshots, videos, and traces
- **TypeScript**: Type-safe code with IntelliSense support
- **Parallel Execution**: Fast test execution with parallel capabilities
- **CI/CD Ready**: Easy integration with Jenkins, GitHub Actions, etc.

## Project Structure

```
saucelabs-playwright-automation/
├── pages/                          # Page Object Models
│   ├── BasePage.ts                # Base page with common methods
│   ├── LoginPage.ts               # Login page interactions
│   ├── InventoryPage.ts           # Product listing page
│   ├── CartPage.ts                # Shopping cart page
│   ├── CheckoutPage.ts            # Checkout information page
│   ├── CheckoutOverviewPage.ts    # Order review page
│   └── CheckoutCompletePage.ts    # Order confirmation page
├── tests/                         # Test specifications
│   ├── checkout.spec.ts           # Main checkout flow tests
│   └── example.spec.ts            # Additional test scenarios
├── playwright-report/             # HTML test reports (generated)
├── test-results/                  # Test execution results (generated)
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd saucelabs-playwright-automation
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Playwright Test
- TypeScript
- All necessary dependencies

### 3. Install Playwright Browsers

```bash
npx playwright install
```

This downloads the required browser binaries (Chromium, Firefox, WebKit).

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Headed Mode (See Browser)

```bash
npm run test:headed
```

### Run Tests in UI Mode (Interactive)

```bash
npm run test:ui
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### Run Tests on Specific Browser

```bash
# Run on Chrome only
npm run test:chrome

# Run on Firefox only
npm run test:firefox

# Run on Safari only
npm run test:webkit
```

### Run All Browsers in Parallel

```bash
npm run test:all
```

### Run Specific Test File

```bash
npx playwright test tests/checkout.spec.ts
```

### Run Tests with Specific Tag

```bash
npx playwright test --grep "checkout"
```

## Test Reports

### View HTML Report

After test execution, view the HTML report:

```bash
npm run test:report
```

This opens an interactive HTML report showing:
- Test results (passed/failed)
- Execution time
- Screenshots on failure
- Video recordings
- Network activity
- Console logs
- Trace viewer for debugging

### Report Formats

The framework generates multiple report formats:
- **HTML Report**: Interactive report with rich details
- **JSON Report**: Machine-readable format for CI/CD
- **JUnit XML**: For Jenkins and other CI tools

Reports are saved in:
- `playwright-report/` - HTML reports
- `test-results/` - JSON and JUnit reports

## Test Coverage

### Main Test: Complete Checkout Flow

**File**: `tests/checkout.spec.ts`

**Test Scenario**: Complete e-commerce checkout process

**Steps**:
1. Login to the application
2. Select 3 random products from inventory
3. Add products to shopping cart
4. Verify cart contents
5. Proceed to checkout
6. Fill in customer information
7. Review order details
8. Complete the purchase
9. Verify order confirmation

**Assertions**:
- Login successful (Products page displayed)
- Correct number of products selected
- Cart badge shows correct count
- All selected products appear in cart
- Checkout pages load correctly
- Order summary displays accurate information
- Order completion message appears
- Success image is visible
- Cart is empty after successful checkout

### Additional Tests

**File**: `tests/example.spec.ts`

Additional test scenarios include:
- Display all products on inventory page
- Add and remove items from cart
- Continue shopping from cart
- Retrieve product details

## Page Object Model

The framework uses the Page Object Model (POM) design pattern for maintainability and reusability.

### BasePage

Contains common methods used across all pages:
- Navigation
- Wait methods
- Screenshot capture
- URL and title getters

### Page Objects

Each page has its own class with:
- **Locators**: Element selectors using Playwright's locator API
- **Actions**: Methods to interact with the page
- **Assertions**: Helper methods for verification

**Example**: InventoryPage

```typescript
// Add random products to cart
const products = await inventoryPage.addRandomProductsToCart(3);

// Get cart count
const count = await inventoryPage.getCartItemCount();

// Navigate to cart
await inventoryPage.goToCart();
```

## CI/CD Integration

### GitHub Actions

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm ci
      - name: Install Playwright Browsers
        run: npx playwright install --with-deps
      - name: Run Playwright tests
        run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### Jenkins

Create a `Jenkinsfile`:

```groovy
pipeline {
    agent any
    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
    post {
        always {
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Test Report'
            ])
            junit 'test-results/junit.xml'
        }
    }
}
```

## Troubleshooting

### Browser Installation Issues

If browsers fail to install:

```bash
# Force reinstall browsers
npx playwright install --force

# Install with system dependencies (Linux)
npx playwright install --with-deps
```

### TypeScript Errors

If you encounter TypeScript errors:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tests Timing Out

Increase timeout in `playwright.config.ts`:

```typescript
timeout: 90 * 1000, // 90 seconds
```

### Headless vs Headed Mode

For debugging, run in headed mode to see the browser:

```bash
npm run test:headed
```

### Port Already in Use

If the report server fails to start, kill existing processes:

```bash
# macOS/Linux
lsof -ti:9323 | xargs kill

# Windows
netstat -ano | findstr :9323
taskkill /PID <PID> /F
```

## Best Practices

1. **Keep Page Objects Updated**: When UI changes, update only the page objects
2. **Use Meaningful Test Names**: Describe what the test validates
3. **Add Comments**: Document complex logic
4. **Follow DRY Principle**: Avoid code duplication
5. **Use Test Steps**: Group related actions for better reporting
6. **Handle Waits Properly**: Use Playwright's auto-waiting features
7. **Clean Test Data**: Ensure tests don't depend on each other
8. **Regular Maintenance**: Update dependencies regularly

## Technology Stack

- **Playwright**: v1.40.0 - Modern automation framework
- **TypeScript**: v5.3.2 - Type-safe JavaScript
- **Node.js**: v18+ - JavaScript runtime
- **npm**: Package manager

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please open an issue in the repository.

---

## Quick Start Summary

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run tests
npm test

# View report
npm run test:report
```

Happy Testing!

