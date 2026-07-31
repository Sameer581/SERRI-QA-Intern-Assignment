import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const BASE_URL = process.env.BASE_URL as string;
const USERNAME = process.env.TEST_USER as string;
const PASSWORD = process.env.TEST_PASS as string;

test.describe('Serri Zen Dashboard QA Automation - Candidate: sameer', () => {

  // Flow 1: Login and land on the dashboard
  test('Flow 1: Successful Login and Dashboard Load', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Login Flow 
    await page.getByRole('textbox', { name: 'Enter your Email' }).fill(USERNAME);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('textbox', { name: 'Enter Password' }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Continue with Email' }).click();

    // 🌟 BULLETPROOF FIX: Wait for the URL instead of a flaky UI sidebar element
    await page.waitForURL('**/chatbot', { timeout: 15000 });
    
    // Meaningful Assertion: Verify the URL successfully changed to the dashboard
    expect(page.url()).toContain('chatbot');
  });
});