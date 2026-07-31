import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const BASE_URL = process.env.BASE_URL as string;
const USERNAME = process.env.TEST_USER as string;
const PASSWORD = process.env.TEST_PASS as string;

test.describe('Serri Zen Dashboard QA Automation - Candidate: sameer', () => {
    // Flow 2: Search and filter contacts
  test('Flow 2: Search and filter contacts in People module', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Login
    await page.getByRole('textbox', { name: 'Enter your Email' }).fill(USERNAME);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('textbox', { name: 'Enter Password' }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Continue with Email' }).click();

    // Wait for the URL to change to chatbot
    await page.waitForURL('**/chatbot', { timeout: 15000 });
    
    // Force a 2-second pause to let the browser's background router calm down
    await page.waitForTimeout(2000); 

    // Now safely navigate to People
    await page.goto('https://app.beta.serri.co.in/people');

    // Wait for the search bar to confirm People dashboard has loaded
    const searchBar = page.getByPlaceholder('Search by name, phone or email');
    await expect(searchBar).toBeVisible({ timeout: 15000 });

    // Search for your manually created contact
    const testContactName = 'sameer_test_search_contact'; 
    await searchBar.fill(testContactName);
    await searchBar.press('Enter');

    // Assertion: Check if the contact name appears in the results
    const contactRow = page.getByRole('cell', { name: testContactName, exact: false });
    await expect(contactRow.first()).toBeVisible({ timeout: 10000 });
  });
});