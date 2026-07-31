# Serri Zen Dashboard QA Automation - Candidate: sameer

This repository contains the automated test suite for the Serri Zen Dashboard QA assignment. The framework is built using Playwright and TypeScript, focusing on strict data isolation, dynamic routing handling, and headless execution.

## 🛠️ Setup Instructions

1. **Install Dependencies**
   Ensure you have Node.js installed, then run:
   ```bash
   npm install

# Install Playwright Browsers

Bash
npx playwright install

# Environment Variables
Create a .env file in the root directory with the following credentials (provided in the assignment):

# Code snippet
BASE_URL=[https://app.beta.serri.co.in/](https://app.beta.serri.co.in/)
TEST_USER=tech+testing@serri.club
TEST_PASS=Qa_testing@2026

# Running the Tests
To execute the full test suite in headless mode (default):

Bash
npx playwright test

# To view the HTML report after execution:

Bash
npx playwright show-report

### 2. Package and Submit
You have two options for your code: a GitHub link OR a Zip file. 

**If you are Zipping the code:**
1. Make absolutely sure you **DELETE the `node_modules` folder** inside your project directory before you zip it, otherwise the file will be too large to email.
2. Zip your project folder.
3. Zip your Evidence folder.

**The Final Email:**
Compose a single email to **`hr@serri.club`** containing:
*   **Subject Line:** QA Tester Intern Assignment Submission - Candidate: sameer
*   **Body:** Keep it professional and brief. 
*   **Attachments:** 
    1. Your zipped code (or GitHub link).
    2. Your Bug Reports (PDF).
    3. Your Strategy Note (PDF).
    4. Your Evidence Folder (Zipped).