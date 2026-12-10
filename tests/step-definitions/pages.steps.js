const { Given, Then } = require('@wdio/cucumber-framework');
const { expect } = require('@wdio/globals');

const ServicesPage = require('../pageobjects/services.page');
const CareersPage = require('../pageobjects/careers.page');

const pages = {
    Services: ServicesPage,
    Careers: CareersPage,
};

Given('the user opens the {string} page', async (page) => {
    const selectedPage = pages[page];

    if (!selectedPage) {
        throw new Error(`Page "${page}" is not defined`);
    }

    await selectedPage.open();
});

Then('the {string} heading should be displayed', async (heading) => {
    const selectedPage = pages[heading];

    if (!selectedPage) {
        throw new Error(`Page "${heading}" is not defined`);
    }

    await expect(selectedPage.heading).toBeDisplayed();
});