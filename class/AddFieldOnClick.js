exports.AddFieldOnClick = class AddFieldOnClick {
    constructor(page) {
        this.page = page;
    }

    async addFieldOnClick() {

        await this.page.getByRole('link', { name: 'IvyForms', exact: true }).click();
        await this.page.locator('button').filter({ hasText: 'Form' }).click();
        await this.page.locator('div').filter({ hasText: /^Start from scratchStart with a blank form and build it your way\.$/ }).first().click();

        await this.page.waitForTimeout(3000);

        await this.page.getByRole('button', { name: 'Text' }).click();
        await this.page.locator('button').filter({ hasText: 'Update' }).click();

        // Wait longer after saving settings to ensure form is stable
        await this.page.waitForTimeout(4000);
        await this.page.waitForLoadState('networkidle');

        const page1Promise = this.page.waitForEvent('popup');
        await this.page.getByRole('tooltip', { name: 'Preview form' }).getByLabel('Action button').click();
        const page1 = await page1Promise;

        // Wait for the popup page to fully load and stabilize
        await page1.waitForLoadState('load');
        await page1.waitForLoadState('domcontentloaded');
        await page1.waitForLoadState('networkidle');

        // Additional wait to ensure form is rendered once
        await page1.waitForTimeout(2000);

        await page1.getByRole('textbox', { name: 'Text' }).first().click();

        await page1.getByRole('button', { name: 'Submit' }).click();

        // Close the popup page to continue testing on the main page
        await page1.close();

        // Navigate back to dashboard
        await this.page.goto('http://localhost:8282/wp-admin/index.php');

        console.log("Text field added and form submitted successfully");

    }

}