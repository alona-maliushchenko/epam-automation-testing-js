const { expect, browser } = require('@wdio/globals');
const HomePage = require('../pageobjects/home.page');

describe('EPAM Home page', () => {
    it('should display the EPAM logo and link to homepage', async () => {
        await HomePage.open();

        await expect(HomePage.logo).toBeDisplayed();
        await expect(HomePage.logo).toHaveAttribute('href', browser.options.baseUrl);
    });

    it('should open and close the burger menu', async () => {
        await HomePage.open();
        await HomePage.burgerMenu.click();
        await HomePage.burgerMenu.click();
        await expect(HomePage.burgerMenu).toBeDisplayed();
    })
});