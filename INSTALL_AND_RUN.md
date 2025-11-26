# Quick Installation and Execution Guide

## Step 1: Install Node.js

### Option A: Using Homebrew (Recommended for macOS)

```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js version 18
brew install node@18

# Add to PATH (add this to your ~/.zshrc file)
echo 'export PATH="/usr/local/opt/node@18/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# Verify installation
node --version   # Should show v18.x.x
npm --version    # Should show v8.x.x or higher
```

### Option B: Direct Download

1. Go to https://nodejs.org/
2. Download macOS Installer (LTS version)
3. Run the installer
4. Follow installation wizard
5. Restart your terminal

## Step 2: Install Project Dependencies

```bash
# Navigate to project directory
cd /Users/mayur.karankal/Desktop/foss_sportal_ui_automaion_testing/dcpuirobottests/saucelabs-playwright-automation

# Install dependencies (takes ~2 minutes)
npm install

# Install Playwright browsers (takes ~3-5 minutes)
npx playwright install
```

## Step 3: Run Tests

### Run All Tests (Headless Mode)
```bash
npm test
```

**Expected Output:**
```
Running 3 tests using 1 worker

  ✓ should successfully complete checkout with 3 random items (15s)
  ✓ should verify cart is empty after successful checkout (8s)
  ✓ should display all products on inventory page (3s)

  3 passed (26s)
```

### Run Tests in Headed Mode (Watch Browser)
```bash
npm run test:headed
```
This opens a real browser so you can watch the tests execute!

### Run Tests in UI Mode (Interactive Debugging)
```bash
npm run test:ui
```
Best for debugging and exploring tests interactively.

### View Test Report
```bash
npm run test:report
```
Opens beautiful HTML report with screenshots and videos.

## Step 4: Run Specific Tests

### Run only checkout test
```bash
npx playwright test tests/checkout.spec.ts
```

### Run only example tests
```bash
npx playwright test tests/example.spec.ts
```

### Run on specific browser
```bash
npm run test:chrome    # Chrome only
npm run test:firefox   # Firefox only
npm run test:webkit    # Safari only
npm run test:all       # All 3 browsers
```

## Common Issues and Solutions

### Issue: "command not found: npm"
**Solution**: Node.js is not installed or not in PATH. Follow Step 1 again.

### Issue: "playwright command not found"
**Solution**: Run `npm install` first.

### Issue: Tests timeout
**Solution**: Check your internet connection. The tests need to access saucedemo.com

### Issue: Permission denied
**Solution**: 
```bash
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) node_modules
```

## Quick Command Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with visible browser |
| `npm run test:ui` | Interactive UI mode |
| `npm run test:debug` | Debug mode |
| `npm run test:report` | View HTML report |

## Verification Checklist

After installation, verify:

- [ ] `node --version` shows v18 or higher
- [ ] `npm --version` shows v8 or higher
- [ ] `npm install` completes successfully
- [ ] `npx playwright install` completes successfully
- [ ] `npm test` runs and passes all tests
- [ ] `npm run test:report` opens the HTML report

## What Happens When Tests Run?

1. **Browser Opens** (if in headed mode)
2. **Navigates** to https://www.saucedemo.com
3. **Logs in** with standard_user / secret_sauce
4. **Selects 3 random products** from the inventory
5. **Adds to cart** and verifies
6. **Completes checkout** with customer info
7. **Verifies order success**
8. **Generates report** with results

## Expected Test Duration

- Individual tests: 3-15 seconds each
- Full suite: ~26 seconds
- With 3 browsers: ~40 seconds

## Success Indicators

When tests pass, you'll see:
```
✓ All tests passed
✓ Screenshots/videos available for review
✓ HTML report generated
✓ No errors in console
```

---

**Ready to Run!** After completing Steps 1-2, just run:
```bash
npm test
```

Good luck! 🎭

