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

Then ('the {string} page heading should be {string}', async (page, heading) => {
    const selectedPage = pages[page];

    if(!selectedPage) {
        throw new Error(`Page "${page}" is not defined`);
    }
    await expect(pages[page].heading).toHaveText(heading);
})