import { test, expect } from '@playwright/test';
import { LoginPage } from "../class/Login";
import { AddFieldOnClick } from "../class/AddFieldOnClick";

// Helper function to retry a test step
async function retryStep(fn, stepName, maxRetries = 1) {
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            await fn();
            if (attempt > 0) {
                console.log(`✅ ${stepName} passed on retry ${attempt}`);
            }
            return;
        } catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                console.log(`⚠️ ${stepName} failed (attempt ${attempt + 1}), retrying...`);
            }
        }
    }
    console.error(`❌ ${stepName} failed after ${maxRetries + 1} attempts`);
    throw lastError;
}

test('IvyForms automation test', async ({ page }) => {

    // Initialize page objects
    const loginPage = new LoginPage(page);
    const addFieldOnClick = new AddFieldOnClick(page);

    // Capture all console errors during the entire test
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.error('Captured error in console:', msg.text());
        }
    });

    // Login to WordPress admin
    await retryStep(async () => {
        await loginPage.goToLoginPage();
        await loginPage.loginToLite('root', 'pass');
    }, 'Login');

    // Add field on click
    await retryStep(async () => {
        await addFieldOnClick.addFieldOnClick();
    }, 'Add Field On Click');



});
