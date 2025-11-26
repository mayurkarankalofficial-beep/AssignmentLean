# Contributing Guide

Thank you for considering contributing to this project! This guide will help you get started.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Coding Standards](#coding-standards)
- [Submitting Changes](#submitting-changes)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

## Code of Conduct

By participating in this project, you agree to maintain a respectful and collaborative environment.

### Our Standards

- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

## How to Contribute

There are many ways to contribute:

1. **Report bugs**: Submit detailed bug reports
2. **Suggest features**: Propose new features or improvements
3. **Write code**: Fix bugs or implement features
4. **Improve documentation**: Enhance or clarify docs
5. **Review code**: Help review pull requests

## Development Setup

### 1. Fork the Repository

Click the "Fork" button on GitHub to create your copy.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/saucelabs-playwright-automation.git
cd saucelabs-playwright-automation
```

### 3. Add Upstream Remote

```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/saucelabs-playwright-automation.git
```

### 4. Install Dependencies

```bash
npm install
npx playwright install
```

### 5. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

## Making Changes

### Running Tests Locally

Before making changes, ensure all tests pass:

```bash
npm test
```

### Making Your Changes

1. Write clean, readable code
2. Follow the existing code style
3. Add tests for new features
4. Update documentation as needed
5. Commit your changes with clear messages

### Testing Your Changes

```bash
# Run all tests
npm test

# Run specific test
npx playwright test tests/your-test.spec.ts

# Run in UI mode for debugging
npm run test:ui
```

## Coding Standards

### TypeScript Style

- Use TypeScript for all code
- Enable strict mode
- Use meaningful variable names
- Add JSDoc comments for public methods

**Example**:

```typescript
/**
 * Add products to cart
 * @param count - Number of products to add
 * @returns Array of selected product names
 */
async addProductsToCart(count: number): Promise<string[]> {
  // Implementation
}
```

### Page Object Pattern

- Keep page objects in `pages/` directory
- Extend `BasePage` for common functionality
- Use descriptive method names
- Document complex logic

**Example**:

```typescript
export class InventoryPage extends BasePage {
  // Locators at the top
  readonly productGrid: Locator;
  
  // Constructor
  constructor(page: Page) {
    super(page);
    this.productGrid = page.locator('.inventory_list');
  }
  
  // Public methods
  async getProductCount(): Promise<number> {
    return await this.productGrid.count();
  }
}
```

### Test Structure

- One test file per feature/page
- Use descriptive test names
- Group related tests with `test.describe()`
- Use `test.step()` for clarity
- Add appropriate assertions

**Example**:

```typescript
test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup
  });

  test('should perform expected action', async () => {
    await test.step('Step 1 description', async () => {
      // Actions
      expect(result).toBe(expected);
    });
  });
});
```

### Naming Conventions

- **Files**: `PascalCase.ts` for classes, `kebab-case.spec.ts` for tests
- **Classes**: `PascalCase`
- **Methods**: `camelCase`
- **Variables**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Interfaces**: `PascalCase` with 'I' prefix optional

### Comments

- Use JSDoc for public methods
- Add inline comments for complex logic
- Avoid obvious comments
- Keep comments up-to-date

### Locator Strategy

Priority order:
1. Data attributes: `[data-test="element"]`
2. User-facing text: `text=Button`
3. Accessible roles: `role=button`
4. CSS selectors: `.class-name` (last resort)

### Assertions

Use appropriate Playwright assertions:

```typescript
// Visibility
await expect(element).toBeVisible();

// Text content
await expect(element).toHaveText('Expected Text');

// Count
expect(items).toHaveLength(3);

// Value comparison
expect(value).toBe(expected);
```

## Submitting Changes

### 1. Commit Your Changes

Use clear, descriptive commit messages:

```bash
git add .
git commit -m "feat: add checkout validation tests"
```

**Commit Message Format**:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `test:` - Test additions/changes
- `refactor:` - Code refactoring
- `style:` - Code style changes
- `chore:` - Maintenance tasks

### 2. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 3. Create Pull Request

1. Go to GitHub
2. Click "New Pull Request"
3. Select your branch
4. Fill in the PR template
5. Submit

### Pull Request Guidelines

**Title**: Clear and descriptive

**Description** should include:
- What changes were made
- Why they were made
- How to test them
- Related issues (if any)

**Example**:

```markdown
## Description
Added validation tests for checkout flow

## Changes
- Created new test file `checkout-validation.spec.ts`
- Added assertions for form validation
- Updated page objects with error message locators

## Testing
Run: `npx playwright test tests/checkout-validation.spec.ts`

## Related Issues
Closes #123
```

### PR Checklist

Before submitting, ensure:
- [ ] Code follows project style guidelines
- [ ] All tests pass locally
- [ ] New tests added for new features
- [ ] Documentation updated if needed
- [ ] Commit messages are clear
- [ ] No merge conflicts
- [ ] PR description is complete

## Reporting Bugs

### Before Submitting

1. Check existing issues
2. Ensure you're using the latest version
3. Try to reproduce the bug

### Bug Report Template

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Step one
2. Step two
3. Step three

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., macOS 12.0]
- Node.js: [e.g., 18.0.0]
- Playwright: [e.g., 1.40.0]
- Browser: [e.g., Chromium]

## Screenshots
If applicable

## Additional Context
Any other relevant information
```

## Requesting Features

### Feature Request Template

```markdown
## Feature Description
Clear description of the feature

## Use Case
Why is this feature needed?

## Proposed Solution
How should it work?

## Alternatives Considered
Other approaches you've thought about

## Additional Context
Any other relevant information
```

## Code Review Process

### For Contributors

- Be open to feedback
- Respond to review comments
- Make requested changes promptly
- Ask questions if unclear

### For Reviewers

- Be constructive and respectful
- Explain the reasoning behind suggestions
- Approve when satisfied
- Test the changes locally if possible

## Development Best Practices

### 1. Keep Changes Focused

- One feature/fix per PR
- Avoid mixing unrelated changes
- Keep PRs reasonably sized

### 2. Write Tests

- Add tests for new features
- Update tests for changed behavior
- Ensure tests are reliable

### 3. Update Documentation

- Update README if needed
- Add/update JSDoc comments
- Update setup guides if applicable

### 4. Stay Current

- Sync with upstream regularly
- Keep dependencies updated
- Follow project announcements

### 5. Communicate

- Ask questions early
- Discuss major changes before implementing
- Keep PR conversations productive

## Getting Help

If you need help:

1. Check the documentation
2. Search existing issues
3. Ask in discussions
4. Open a question issue

## Recognition

Contributors will be recognized in:
- Contributors list in README
- Release notes for significant contributions
- Project documentation

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

## Questions?

Feel free to ask questions by:
- Opening an issue
- Starting a discussion
- Contacting maintainers

Thank you for contributing!

