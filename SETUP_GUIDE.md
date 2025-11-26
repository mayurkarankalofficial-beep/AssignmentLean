# Setup Guide - Sauce Labs Automation Suite

This guide provides step-by-step instructions for setting up and running the Sauce Labs automated test suite.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Step-by-Step Installation](#step-by-step-installation)
3. [Verify Installation](#verify-installation)
4. [Running Your First Test](#running-your-first-test)
5. [Understanding Test Results](#understanding-test-results)
6. [Advanced Configuration](#advanced-configuration)
7. [Common Issues](#common-issues)

## System Requirements

### Operating Systems
- Windows 10/11
- macOS 10.15 or later
- Linux (Ubuntu 20.04 or later recommended)

### Software Requirements
- **Node.js**: Version 18.x or higher
- **npm**: Version 8.x or higher (comes with Node.js)
- **Git**: Version 2.x or higher
- **Internet Connection**: Required for downloading dependencies

### Hardware Requirements
- **RAM**: Minimum 4GB (8GB recommended)
- **Disk Space**: At least 2GB free space
- **CPU**: Multi-core processor recommended for parallel execution

## Step-by-Step Installation

### Step 1: Install Node.js

#### Windows
1. Download Node.js from [https://nodejs.org/](https://nodejs.org/)
2. Run the installer (choose LTS version)
3. Follow installation wizard
4. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

#### macOS
Using Homebrew:
```bash
brew install node@18
```

Or download from [https://nodejs.org/](https://nodejs.org/)

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Step 2: Install Git

#### Windows
Download from [https://git-scm.com/download/win](https://git-scm.com/download/win)

#### macOS
```bash
brew install git
```

#### Linux
```bash
sudo apt-get install git
```

### Step 3: Clone the Repository

```bash
# Navigate to your desired directory
cd /path/to/your/workspace

# Clone the repository
git clone <repository-url>

# Navigate into the project
cd saucelabs-playwright-automation
```

### Step 4: Install Project Dependencies

```bash
npm install
```

This command installs:
- Playwright Test framework
- TypeScript compiler
- Type definitions
- All required dependencies

**Expected Output:**
```
added 200+ packages in 30s
```

### Step 5: Install Playwright Browsers

```bash
npx playwright install
```

This downloads browser binaries (Chromium, Firefox, WebKit).

**Expected Output:**
```
Downloading Chromium...
Downloading Firefox...
Downloading WebKit...
```

**Note**: This may take 5-10 minutes depending on internet speed.

#### Install with System Dependencies (Linux only)

On Linux, you may need system dependencies:

```bash
npx playwright install --with-deps
```

### Step 6: Verify Project Structure

Your project should look like this:

```
saucelabs-playwright-automation/
├── node_modules/          # Installed dependencies
├── pages/                 # Page Object Models
├── tests/                 # Test files
├── playwright.config.ts   # Configuration
├── package.json          # Project metadata
├── tsconfig.json         # TypeScript config
└── README.md             # Documentation
```

## Verify Installation

### Check Node.js and npm

```bash
node --version
# Should show v18.x.x or higher

npm --version
# Should show v8.x.x or higher
```

### Check Playwright

```bash
npx playwright --version
# Should show Version 1.40.0 or similar
```

### Check TypeScript

```bash
npx tsc --version
# Should show Version 5.3.2 or similar
```

## Running Your First Test

### 1. Run All Tests

```bash
npm test
```

**What happens:**
- Playwright starts in headless mode
- Tests execute on Chromium browser by default
- Results are displayed in terminal
- Reports are generated

**Expected Output:**
```
Running 3 tests using 1 worker

  ✓ [chromium] › checkout.spec.ts:28:3 › should successfully complete checkout (15s)
  ✓ [chromium] › checkout.spec.ts:150:3 › should verify cart is empty (8s)
  ✓ [chromium] › example.spec.ts:25:3 › should display all products (3s)

  3 passed (26s)
```

### 2. Run Tests in Headed Mode (See Browser)

```bash
npm run test:headed
```

This opens a real browser window so you can watch the test execution.

### 3. Run Tests in UI Mode (Interactive)

```bash
npm run test:ui
```

This opens Playwright's UI mode with:
- Test explorer
- Time travel debugging
- Watch mode
- Pick locator tool

### 4. Run Specific Test File

```bash
npx playwright test tests/checkout.spec.ts
```

### 5. Run Single Test

```bash
npx playwright test tests/checkout.spec.ts:28
```

## Understanding Test Results

### Terminal Output

```
Running 1 test using 1 worker

  ✓ should successfully complete checkout (15s)
    - Login to the application
    - Select 3 random products and add to cart
    - Navigate to cart and verify selected items
    - Proceed to checkout information page
    - Fill checkout information and continue
    - Verify order details on overview page
    - Complete the order
    - Navigate back to home page

  1 passed (15s)
```

### HTML Report

After test execution, view the HTML report:

```bash
npm run test:report
```

**The report shows:**
- Test status (passed/failed)
- Execution time
- Screenshots (on failure)
- Video recordings
- Network requests
- Console logs
- Test steps

### Report Location

- **HTML Report**: `playwright-report/index.html`
- **JSON Report**: `test-results/results.json`
- **JUnit Report**: `test-results/junit.xml`

### Screenshots and Videos

When tests fail:
- Screenshots: `test-results/<test-name>-<browser>/screenshot.png`
- Videos: `test-results/<test-name>-<browser>/video.webm`
- Traces: `test-results/<test-name>-<browser>/trace.zip`

## Advanced Configuration

### Configure Browsers

Edit `playwright.config.ts` to enable/disable browsers:

```typescript
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

### Configure Timeouts

```typescript
use: {
  actionTimeout: 15000,      // 15 seconds for actions
  navigationTimeout: 30000,  // 30 seconds for navigation
}
```

### Configure Retries

```typescript
retries: 2,  // Retry failed tests 2 times
```

### Configure Workers (Parallel Execution)

```typescript
workers: 4,  // Run 4 tests in parallel
```

### Configure Base URL

Already set to `https://www.saucedemo.com`, but can be changed:

```typescript
use: {
  baseURL: 'https://your-app-url.com',
}
```

## Common Issues

### Issue 1: Browser Installation Fails

**Error**: "Failed to download Chromium"

**Solution**:
```bash
# Clear cache
rm -rf ~/.cache/ms-playwright

# Reinstall
npx playwright install --force
```

### Issue 2: Permission Denied (macOS/Linux)

**Error**: "EACCES: permission denied"

**Solution**:
```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) ./node_modules
```

### Issue 3: Tests Timeout

**Error**: "Test timeout of 30000ms exceeded"

**Solution**:
1. Increase timeout in `playwright.config.ts`
2. Check internet connection
3. Run in headed mode to see what's happening

### Issue 4: Cannot Find Module

**Error**: "Cannot find module '@playwright/test'"

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue 5: Port Already in Use

**Error**: "Port 9323 is already in use"

**Solution**:
```bash
# macOS/Linux
lsof -ti:9323 | xargs kill

# Windows
netstat -ano | findstr :9323
taskkill /PID <PID> /F
```

## Next Steps

1. **Explore Tests**: Review test files in `tests/` directory
2. **Study Page Objects**: Examine page objects in `pages/` directory
3. **Modify Tests**: Try adding new test scenarios
4. **Run on Different Browsers**: Test on Firefox and WebKit
5. **Integrate CI/CD**: Set up continuous testing

## Support

If you encounter issues:
1. Check the [README.md](README.md) for detailed documentation
2. Review [Playwright Documentation](https://playwright.dev)
3. Open an issue in the repository

## Summary Commands

```bash
# Installation
npm install
npx playwright install

# Running Tests
npm test                    # Run all tests
npm run test:headed        # Run with visible browser
npm run test:ui            # Interactive UI mode
npm run test:debug         # Debug mode
npm run test:report        # View HTML report

# Specific Browsers
npm run test:chrome        # Chrome only
npm run test:firefox       # Firefox only
npm run test:webkit        # Safari only
npm run test:all          # All browsers
```

Congratulations! You're ready to start automating tests with Playwright.

