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

        // Open burger menu
        await HomePage.burgerMenu.click();
        await expect(HomePage.navigationMenu).toBeDisplayed();

        const links = await HomePage.navigationLinks;
        await expect(links).toBeElementsArrayOfSize(5);
        await expect(links[0]).toHaveText('Services');
        await expect(links[1]).toHaveText('Industries');
        await expect(links[2]).toHaveText('Insights');
        await expect(links[3]).toHaveText('About');
        await expect(links[4]).toHaveText('Careers');

        //Close burger menu
        await HomePage.burgerMenu.click();
        await expect(HomePage.burgerMenu).not.toBeDisplayed();
    })
});