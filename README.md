🧪 Sauce Demo UI Automation with Playwright
Automated UI tests for the Sauce Demo e-commerce site using Playwright and TypeScript. The project follows best practices with a modular structure, reusable utilities, and clean reporting.

📦 Project Structure
Code
sauce-demo-playwright/
│
├── pages/           # Page Object Models
├── tests/           # Test cases
├── utils/           # Reusable functions (click, fill, screenshot, etc.)
├── data/            # testData.json for credentials and product info
├── config/          # properties.ts for URLs
├── screenshots/     # Saved screenshots from test runs
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md


⚙️ Dependency Installation
**************************

# Initialize project
npm init playwright@latest

"https://playwright.dev/docs/intro"

🚀 Test Execution Commands
******************************

# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/specific_test_name.spec.ts

# Run tests with HTML report
npx playwright test --reporter=html

📊 View HTML Report
#npx playwright show-report


This will launch a browser window showing test results, screenshots, and logs.

📸 Screenshots
Screenshots are automatically saved in the /screenshots directory with timestamped filenames. Each test case includes a call to takeScreenshot() for visual verification.

📁 Data & Config
Test Data: Stored in data/testData.json and loaded via testData.ts

URLs: Centralized in config/properties.ts for easy environment switching

🧠 Challenges & Solutions
Challenge	Solution
🔄 Repeated actions across tests	Created reusable utility functions in utils/ (click, fill, screenshot)
🔐 Managing credentials & test data	Centralized in testData.json for easy updates
🌐 Hardcoded URLs	Moved to properties.ts for flexibility and cleaner code
📸 Screenshot clutter	Organized all screenshots in a dedicated folder with timestamped names
🧪 Test readability	Used Page Object Model to separate logic from test assertions
🧼 HTML report clarity	Enabled Playwright’s built-in HTML reporter for clean visualization


✅ Test Coverage
******************************
#Login (valid/invalid)

#Product sorting By Price

#Addproducts

#RemoveProducts

#View cart

#Checkout form

#Cancel checkout

#RemoveFromCart

#Empty cart checkout

#Logout

🧭 GitHub Setup & Push Instructions
# 1. Initialize Git repository
git init

# 2. Add all project files
git add .

# 3. Commit your changes
git commit -m "Initial commit: Setup Playwright automation framework for SWAG_LAB"

# 4. make GitHub repo from my account 


# 5. Link local repo to GitHub remote
git remote add origin https://github.com/RehabKhaledalam/Playwright-UI-Automation-SWAG_LAB.git

# 6. Push code to GitHub
git push -u origin main



