# Quick Start Guide - 5 Minutes to First Test

This guide gets you running tests in under 5 minutes.

## Prerequisites Check

Verify you have Node.js installed:

```bash
node --version
# Should show v18.x.x or higher
```

Don't have Node.js? Download from: https://nodejs.org/

## 3-Step Setup

### Step 1: Install Dependencies (2 minutes)

```bash
cd saucelabs-playwright-automation
npm install
```

### Step 2: Install Browsers (3 minutes)

```bash
npx playwright install
```

### Step 3: Run Tests

```bash
npm test
```

That's it! Your tests are running.

## Expected Output

```
Running 3 tests using 1 worker

  ✓ [chromium] › checkout.spec.ts:28:3 › should successfully complete checkout (15s)
  ✓ [chromium] › checkout.spec.ts:150:3 › should verify cart is empty (8s)
  ✓ [chromium] › example.spec.ts:25:3 › should display all products (3s)

  3 passed (26s)
```

## View Test Report

```bash
npm run test:report
```

Opens an interactive HTML report in your browser.

## Essential Commands

```bash
npm test              # Run all tests (headless)
npm run test:headed   # Run with visible browser
npm run test:ui       # Interactive UI mode
npm run test:report   # View HTML report
npm run test:debug    # Debug mode
```

## What Just Happened?

Your tests just:
1. Opened the Sauce Labs demo website
2. Logged in with test credentials
3. Selected 3 random products
4. Added them to the cart
5. Went through checkout process
6. Completed the order
7. Verified success

All automatically, in about 26 seconds!

## Next Steps

1. Open `tests/checkout.spec.ts` to see the main test
2. Open `pages/InventoryPage.ts` to see page objects
3. Read `README.md` for full documentation
4. Run `npm run test:ui` to explore tests interactively

## Troubleshooting

### Issue: "command not found: npm"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: "playwright command not found"
**Solution**: Run `npm install` first

### Issue: Tests timeout
**Solution**: Check your internet connection

### Issue: Permission errors
**Solution**: 
```bash
sudo chown -R $(whoami) ~/.npm
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Watch tests run |
| `npm run test:ui` | Interactive mode |
| `npm run test:report` | View results |
| `npm run test:debug` | Debug mode |
| `npm run test:chrome` | Chrome only |
| `npm run test:firefox` | Firefox only |
| `npm run test:webkit` | Safari only |
| `npx playwright codegen` | Record test |

## Project Structure

```
tests/            - Your test files
pages/            - Page objects
utils/            - Helper functions
playwright-report/ - Test reports (generated)
test-results/     - Test outputs (generated)
```

## Need More Help?

- **Setup Details**: Read `SETUP_GUIDE.md`
- **Full Documentation**: Read `README.md`
- **Architecture**: Read `ARCHITECTURE.md`
- **Playwright Docs**: https://playwright.dev

## Common Tasks

### Run Specific Test
```bash
npx playwright test tests/checkout.spec.ts
```

### Run in Debug Mode
```bash
npm run test:debug
```

### Generate New Test
```bash
npx playwright codegen https://www.saucedemo.com
```

### Clear Cache and Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
npx playwright install
```

## Tips

1. **First Time**: Run `npm run test:headed` to watch tests
2. **Debugging**: Use `npm run test:ui` for time-travel debugging
3. **Reports**: Always check reports with `npm run test:report`
4. **Learning**: Study `tests/checkout.spec.ts` for examples

## You're Ready!

You now have a professional test automation framework running.

Start exploring:
- Modify tests in `tests/`
- Add new page objects in `pages/`
- Check out the full documentation

Happy Testing! 🎭

