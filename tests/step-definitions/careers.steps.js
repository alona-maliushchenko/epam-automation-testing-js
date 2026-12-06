const { Given, Then } = require('@wdio/cucumber-framework');
const { expect, browser } = require('@wdio/globals');

const CareersPage = require('../pageobjects/careers.page');

Given('the user opens the EPAM Careers page', async () => {
    await CareersPage.open();
});

Then('the Careers page should be displayed', async () => {
    await expect(browser).toHaveUrl(
        expect.stringContaining('/careers')
    );
});

Then('the job search button should be displayed', async () => {
    const buttons = await CareersPage.searchJobButton;

    await expect(buttons.length).toBeGreaterThan(0);

    for (const button of buttons) {
        await expect(button).toBeDisplayed();
    }
});