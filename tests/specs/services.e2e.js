const { expect } = require('@wdio/globals');
const ServicesPage = require("../pageobjects/services.page");

describe('EPAM Services page', () => {
    it('should display the Services page heading', async () => {
        await ServicesPage.open();
        await expect(ServicesPage.heading).toBeDisplayed();
        await expect(ServicesPage.heading).toHaveText('Services');
    })
})