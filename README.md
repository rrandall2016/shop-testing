# 🧪 Sauce Demo UI Automation Test Suite

A comprehensive Playwright-based test automation suite for the [Sauce Demo](https://www.saucedemo.com/) e-commerce application. This project demonstrates professional QA practices including page object model, cross-browser testing, end-to-end workflows, and detailed reporting.

## 📋 Overview

This test suite covers critical user workflows on Sauce Demo:

- **Authentication**: Login validation, error handling, user role testing
- **Inventory Management**: Product browsing, sorting, filtering, cart operations
- **Checkout Flow**: Complete e2e purchase flow from cart to order confirmation
- **Cross-Browser Testing**: Chromium and Firefox coverage
- **Reporting**: HTML reports with traces, screenshots, and videos

### Test Statistics

| Category | Test Count | Coverage |
|----------|-----------|----------|
| Login Tests | 11 | Authentication, validation, error handling |
| Inventory Tests | 11 | Products, sorting, cart, navigation |
| Checkout Tests | 10 | Cart, checkout flow, validation |
| **Total** | **32 tests** | **Full E2E coverage** |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd sauce-shop-ui

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run specific test file
npx playwright test tests/login.spec.ts

# Run tests with specific tag
npx playwright test --grep @smoke

# Run tests in debug mode
npx playwright test --debug

# Run specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
```

### Viewing Reports

```bash
# Show HTML test report
npm run report

# Generate and view latest report
npx playwright show-report
```

---

## 📁 Project Structure

```
sauce-shop-ui/
├── pages/                           # Page Object Models
│   ├── login-page.ts               # Login page interactions
│   ├── inventory-page.ts           # Product inventory page
│   ├── cart-page.ts                # Shopping cart page
│   ├── checkout-page.ts            # Checkout workflow pages
│   └── search-page.ts              # Search functionality (legacy)
│
├── tests/                           # Test Specifications
│   ├── login.spec.ts               # Authentication tests
│   ├── inventory.spec.ts           # Product browsing tests
│   ├── checkout.spec.ts            # Purchase flow tests
│   └── search.spec.ts              # Search tests (legacy)
│
├── scripts/                         # Automation Scripts
│   ├── archive-playwright-report.js
│   └── archive-reports.js
│
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies
└── azure-pipelines.yml             # CI/CD configuration
```

---

## 🏗️ Architecture: Page Object Model

This project uses the **Page Object Model (POM)** pattern for maintainability and scalability.

### Example: LoginPage

```typescript
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

### Test Usage

```typescript
test('Valid login with standard user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  expect(page.url()).toContain('/inventory.html');
});
```

**Benefits**:
- 🎯 Centralized locator management
- 🔄 Easy locator updates (single point of change)
- 📚 Readable, reusable test code
- 🛡️ Reduced test maintenance

---

## 🧬 Test Coverage Breakdown

### 1️⃣ Login Tests (`login.spec.ts`) - 11 Tests

**Positive Cases:**
- ✅ Valid login with standard user
- ✅ Valid login with problem user
- ✅ Valid login with performance glitch user

**Negative Cases:**
- ❌ Invalid username
- ❌ Invalid password
- ❌ Locked out user

**Validation Cases:**
- 🔍 Empty username validation
- 🔍 Empty password validation
- 🔍 Form element visibility
- 🔍 Button enabled state
- 🔍 Input field functionality

**Why it matters**: Authentication is the first step in any application. Comprehensive login testing ensures security and UX quality.

---

### 2️⃣ Inventory Tests (`inventory.spec.ts`) - 11 Tests

**Product Listing:**
- 📦 Load products on page
- 📦 Retrieve all product names
- 📦 Retrieve all product prices

**Sorting & Filtering:**
- 📊 Sort A→Z, Z→A
- 📊 Sort by price: Low→High, High→Low
- 🧪 Verify sort correctness with assertions

**Cart Operations:**
- 🛒 Add single item
- 🛒 Add multiple items
- 🛒 Cart badge updates correctly
- 🛒 Navigate to cart page

**Navigation:**
- 🔗 Logout functionality
- 🔗 Cart link navigation

**Why it matters**: Shopping experience depends on browsing, sorting, and cart interactions. This covers the full inventory workflow.

---

### 3️⃣ Checkout Tests (`checkout.spec.ts`) - 10 Tests

**End-to-End Flow:**
- 🛍️ Add items → Cart → Checkout → Complete order
- 📸 Screenshots at each step (order, overview, completion)

**Form Validation:**
- ❌ Missing first name error
- ❌ Missing last name error
- ❌ Missing postal code error

**Cart Management:**
- 🗑️ Remove item from cart
- 🗑️ Continue shopping (return to inventory)
- ✅ Multiple items persist through checkout

**Checkout Actions:**
- ✅ Complete checkout successfully
- ❌ Cancel checkout (return to cart)
- 🏠 Return to home after order

**Advanced Cases:**
- 🎯 Special characters in names (O'Brien)
- 📊 Multiple item order verification

**Why it matters**: The checkout flow is the **revenue-critical** workflow. Any issues here directly impact business. This tests the complete purchase journey.

---

## 🔧 Configuration

### Playwright Config (`playwright.config.ts`)

```typescript
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,        // Parallel test execution
  retries: process.env.CI ? 2 : 0,  // Retry flaky tests on CI
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['./scripts/archive-playwright-report.js', { archiveDir: 'reports' }],
  ],
  use: {
    trace: 'on',              // Record traces for debugging
    screenshot: 'on',         // Capture screenshots
    video: 'on',              // Record videos
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
```

### Key Features:

- **Cross-browser testing**: Chromium + Firefox
- **Parallel execution**: Faster test runs
- **Rich artifacts**: Traces, screenshots, videos for debugging
- **CI/CD ready**: Retries and reporting built-in

---

## 📊 Reporting

### Test Report Features

- ✅ Pass/fail status with duration
- 📸 Screenshots for each step
- 🎥 Video recordings
- 🔍 Execution traces for debugging
- 📝 Test name, tags, and metadata

### Accessing Reports

```bash
# View latest report
npm run report

# View specific report
npx playwright show-report playwright-report/

# Archive old reports
npm run archive:reports
```

---

## 🔄 CI/CD Integration

### Azure Pipelines (`azure-pipelines.yml`)

This project is configured for Azure Pipelines CI/CD:

```yaml
trigger:
  - main

pool:
  vmImage: 'ubuntu-latest'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'
  - script: npm install
  - script: npx playwright install --with-deps
  - script: npx playwright test
  - task: PublishPipelineArtifact@1
    inputs:
      targetPath: 'playwright-report'
      artifact: 'playwright-report'
```

**Pipeline Features**:
- Runs on every commit to main
- Automated environment setup
- Test execution with retries
- Report artifact publishing

---

## 🎓 Test Case Examples

### Login Test (Positive)

```typescript
test('Valid login with standard user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  
  // Assertion
  expect(page.url()).toContain('/inventory.html');
});
```

### Checkout Test (E2E)

```typescript
test('Complete full checkout flow', async ({ page }, testInfo) => {
  // Setup
  await inventoryPage.addProductToCart('Sauce Labs Backpack');
  await inventoryPage.goToCart();

  // Action
  await cartPage.proceedToCheckout();
  await checkoutPage.fillCheckoutInfo('John', 'Doe', '12345');
  await checkoutPage.continueCheckout();

  // Assertion
  await checkoutPage.expectCheckoutComplete();
  
  // Artifact
  await testInfo.attach('completion-screenshot', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png',
  });
});
```

---

## 🌐 Test Users (Sauce Demo)

The Sauce Demo application provides special test users:

| Username | Password | Purpose |
|----------|----------|---------|
| `standard_user` | `secret_sauce` | Normal user flow |
| `problem_user` | `secret_sauce` | Tests UI rendering issues |
| `performance_glitch_user` | `secret_sauce` | Tests slow load times |
| `locked_out_user` | `secret_sauce` | Tests lockout handling |

---

## 🐛 Debugging

### Debug Mode

```bash
npx playwright test --debug
# Opens Playwright Inspector with step-by-step execution
```

### Using Inspector

```typescript
test('Debug example', async ({ page }) => {
  await page.pause();  // Pauses at this point
  // Inspect page, run commands in console
});
```

### Trace Viewer

```bash
npx playwright show-trace trace-file.zip
```

---

## 📈 QA Best Practices Demonstrated

✅ **Page Object Model**: Separation of concerns, maintainability  
✅ **Atomic Tests**: Single responsibility per test  
✅ **Descriptive Names**: Clear test intentions  
✅ **Positive + Negative**: Happy path and error scenarios  
✅ **Assertions**: Validate expected behavior  
✅ **Artifacts**: Screenshots and traces for debugging  
✅ **Parallel Execution**: Faster feedback  
✅ **CI/CD Integration**: Automated quality gates  
✅ **Cross-Browser**: Compatibility assurance  
✅ **Error Handling**: Validation and edge cases  

---

## 🚀 Extending the Test Suite

### Adding a New Test

```typescript
// 1. Create page object (e.g., pages/new-page.ts)
export class NewPage {
  readonly page: Page;
  // ... locators and methods
}

// 2. Create test file (e.g., tests/new.spec.ts)
import { test, expect } from '@playwright/test';
import { NewPage } from '../pages/new-page';

test('New test case', async ({ page }) => {
  const newPage = new NewPage(page);
  // ... test logic
});
```

### Adding a New Reporter

Edit `playwright.config.ts`:

```typescript
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['json', { outputFile: 'test-results.json' }],
  ['junit', { outputFile: 'junit.xml' }],
],
```

---

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Sauce Demo Application](https://www.saucedemo.com)
- [Page Object Model Best Practices](https://playwright.dev/docs/pom)
- [CI/CD with Azure Pipelines](https://docs.microsoft.com/en-us/azure/devops/pipelines)

---

## 📝 License

ISC

---

## ✨ Portfolio Highlights

This project demonstrates:

- 🎯 **32+ comprehensive test cases** covering critical workflows
- 🏗️ **Professional architecture** using Page Object Model
- 🔄 **Cross-browser compatibility** (Chromium, Firefox)
- 📊 **Advanced reporting** with artifacts and traces
- 🤖 **CI/CD integration** with Azure Pipelines
- ✅ **QA best practices** and industry standards
- 🧪 **End-to-end testing** of real workflows (login → checkout)
- 📈 **Scalable design** for easy test additions

Perfect for demonstrating QA automation expertise to hiring managers. 🚀
