const { expect } = require('@wdio/globals');
const CareersPage = require('../pageobjects/careers.page');

describe('EPAM Careers page', () => {
    it('should display the section heading', async () => {
        await CareersPage.open();

        await expect(CareersPage.heading).toBeDisplayed();
    });

    it('should display the job search button', async () => {
        await CareersPage.open();

        await expect(CareersPage.searchJobButton).toBeDisplayed();
        await expect(CareersPage.searchJobButton).toHaveText('START YOUR SEARCH HERE');
    });
    it('should display the job search button', async () => {
        await CareersPage.open();

        await expect(CareersPage.searchJobButton).toBeDisplayed();
        await expect(CareersPage.searchJobButton).toHaveText('START YOUR SEARCH HERE');
    });
});