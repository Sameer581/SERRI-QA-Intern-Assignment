import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const BASE_URL = process.env.BASE_URL as string;
const USERNAME = process.env.TEST_USER as string;
const PASSWORD = process.env.TEST_PASS as string;

test.describe('Serri Zen Dashboard QA Automation - Candidate: sameer', () => {  
    // Flow 3: Create a Template
  test('Flow 3: Create a new template and verify it appears in list', async ({ page }) => {
    // 1. Login (Using our bulletproof method)
    await page.goto(BASE_URL);
    await page.getByRole('textbox', { name: 'Enter your Email' }).fill(USERNAME);
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('textbox', { name: 'Enter Password' }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Continue with Email' }).click();
    await page.waitForURL('**/chatbot', { timeout: 15000 });
    await page.waitForTimeout(2000); 

    // 2. Navigate to Templates module (Bypassing hidden sidebar)
    await page.goto('https://app.beta.serri.co.in/template-message');
    await page.getByRole('button', { name: 'New Template' }).click();

    // 3. Fill out the Template Form (Cleaned up from Codegen)
    const templateName = 'sameer_welcome_message_02'; // Mandatory Candidate Prefix!
    await page.getByRole('textbox', { name: 'Template name *' }).fill(templateName);
    
    // Select Category (Utility)
    await page.getByText('Utility').click();

    // Select Account
    await page.getByRole('button', { name: 'Select Account' }).click();
    await page.getByText('rohitsmock test account').click();

    // Fill Header and Body
    await page.getByRole('textbox', { name: 'Header · Optional' }).fill('MAIN MENU TESTING');
    await page.locator('.tiptap').fill('Hello sameer');

    // Add Interactive Buttons
    // Button 1: Quick Reply (Menu)
    await page.getByRole('button', { name: 'Quick Reply' }).click();
    await page.getByRole('textbox', { name: 'Button text' }).fill('Menu');
    
    // Button 2: Quick Reply (Services)
    await page.getByRole('button', { name: 'Quick Reply' }).click();
    await page.locator('#quick-reply-1').fill('Services');
    
    // Button 3: URL (Test)
    await page.getByRole('button', { name: 'URL' }).click();
    await page.getByRole('textbox', { name: 'Button title' }).fill('Test');
    await page.getByRole('textbox', { name: 'https://' }).fill('https://serritest.com');
    
    // Button 4: Phone Call (Call)
    await page.getByRole('button', { name: 'Phone Call' }).click();
    await page.locator('#phone-title-0').fill('Call');
    await page.getByRole('spinbutton', { name: 'Phone number value' }).fill('9897224378');

    // 4. Submit the Template
    await page.getByRole('button', { name: /Submit|Save|Create/i }).click();

    await page.waitForTimeout(5000);
    // 🌟 Navigate directly back to the templates list URL to verify
    await page.goto('https://app.beta.serri.co.in/template-message');

    // 5. Meaningful Assertion: Verify we successfully returned to the templates management page
    await page.waitForURL('**/template-message', { timeout: 15000 });
    expect(page.url()).toContain('template-message');

    const templateElement = page.getByText(templateName);
    await expect(templateElement.first()).toBeVisible({ timeout: 10000 });
});
});