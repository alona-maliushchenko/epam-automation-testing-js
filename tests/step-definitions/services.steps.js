const { Given, Then } = require('@wdio/cucumber-framework');
const { expect, browser } = require('@wdio/globals');

const ServicesPage = require('../pageobjects/services.page');

Given('the user opens the EPAM Services page', async () => {
    await ServicesPage.open();
});

Then('the Services page should be displayed', async () => {
    await expect(browser).toHaveUrl(
        expect.stringContaining('/services')
    );
});

Then('the Services page heading should be displayed', async () => {
    await expect(ServicesPage.heading).toBeDisplayed();
});