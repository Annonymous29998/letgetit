const { test, expect } = require('@playwright/test');

const CUSTOMER = {
    username: process.env.TEST_CUSTOMER_USERNAME || '',
    password: process.env.TEST_CUSTOMER_PASSWORD || '',
    fullName: process.env.TEST_CUSTOMER_NAME || 'Demo Flow Tester'
};

const hasCustomerCredentials = !!(CUSTOMER.username && CUSTOMER.password);

async function customerLogin(page) {
    await page.goto('/index.html');
    await page.getByRole('button', { name: 'LOG IN' }).click();
    await expect(page.locator('#loginScreen')).toBeVisible();
    await page.locator('#username').fill(CUSTOMER.username);
    await page.locator('#password').fill(CUSTOMER.password);
    await page.locator('.sign-in-btn').click();
    await page.waitForURL('**/dashboard.html', { timeout: 15000 });
}

test.describe('Transfer wizard flow', function () {
    test.beforeEach(function () {
        test.skip(!hasCustomerCredentials, 'Set TEST_CUSTOMER_USERNAME and TEST_CUSTOMER_PASSWORD');
    });

    test('balances appear immediately when opening transfer wizard', async function ({ page }) {
        await customerLogin(page);
        await page.goto('/pay_transfer.html');
        await expect(page.locator('#transferOption')).toBeVisible();

        const openedAt = Date.now();
        await page.locator('#transferOption').click();
        await expect(page.locator('#payFlowOverlay')).toHaveClass(/is-open/);

        const fromItems = page.locator('#payFlowBody .pay-flow-list-item[data-field="fromAccount"]');
        await expect(fromItems.first()).toBeVisible({ timeout: 3000 });

        const firstBalance = fromItems.first().locator('.pay-flow-list-item-text span');
        await expect(firstBalance).toContainText('Available:', { timeout: 2000 });

        const balanceText = await firstBalance.innerText();
        const elapsedMs = Date.now() - openedAt;

        expect(balanceText).not.toMatch(/Loading/i);
        expect(balanceText).toMatch(/\$12,500\.50/);
        // Must show a real amount quickly (not wait for a later click)
        expect(elapsedMs).toBeLessThan(2500);

        // Current + Savings should both show balances without selecting first
        await expect(fromItems).toHaveCount(2);
        const allText = await page.locator('#payFlowBody').innerText();
        expect(allText).toContain('Current Account');
        expect(allText).toContain('Savings Account');
        expect(allText).toContain('Available: $12,500.50');
        expect(allText).toContain('Available: $8,400.25');
    });

    test('completing transfer shows Account Restricted modal', async function ({ page }) {
        await customerLogin(page);
        await page.goto('/pay_transfer.html');

        await page.locator('#transferOption').click();
        await expect(page.locator('#payFlowOverlay')).toHaveClass(/is-open/);

        // Step 1: from account
        await page.locator('#payFlowBody .pay-flow-list-item[data-field="fromAccount"]').first().click();
        await page.locator('#payFlowPrimaryBtn').click();

        // Step 2: to account
        await page.locator('#payFlowBody .pay-flow-list-item[data-field="toAccount"]').first().click();
        await page.locator('#payFlowPrimaryBtn').click();

        // Step 3: amount
        await page.locator('#flowAmount').fill('25.00');
        await page.locator('#payFlowPrimaryBtn').click();

        // Step 4: review / transfer
        await expect(page.locator('#payFlowPrimaryBtn')).toContainText('TRANSFER');
        await page.locator('#payFlowPrimaryBtn').click();

        const modal = page.locator('#restrictionModal');
        await expect(modal).toBeVisible({ timeout: 5000 });
        await expect(modal).toContainText(/Account Restricted|restricted/i);
        await expect(modal.locator('#payRestrictionTitle')).toBeVisible();
        await expect(modal.locator('#restrictionMessage')).toContainText(CUSTOMER.fullName.split(' ')[0]);
        await expect(modal.locator('#closeRestrictionBtn')).toBeVisible();

        // Wizard should be closed when restriction shows
        await expect(page.locator('#payFlowOverlay')).not.toHaveClass(/is-open/);
    });
});
