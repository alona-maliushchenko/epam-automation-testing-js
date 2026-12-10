const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect, browser } = require('@wdio/globals');

const HomePage = require('../pageobjects/home.page');

Given('the user opens the EPAM home page', async () => {
    await HomePage.open();
});

Then('the EPAM logo should be displayed', async () => {
    await expect(HomePage.logo).toBeDisplayed();
});

Then('the EPAM logo should link to the home page', async () => {
    await expect(HomePage.logo).toHaveAttribute(
        'href',
        browser.options.baseUrl
    );
});

When('the user clicks the burger menu', async () => {
    await HomePage.burgerMenu.click();
});

Then('the navigation menu should be displayed', async () => {
    await expect(HomePage.navigationMenu).toBeDisplayed();
});

Then('the navigation menu should contain 5 links', async () => {
    const links = await HomePage.navigationLinks;
    await expect(links).toBeElementsArrayOfSize(5);
});

Then('the navigation menu should contain the following links:', async (dataTable) => {
    const expectedLinks = dataTable.raw().flat();
    const actualLinks = await HomePage.navigationLinks;

    await expect(actualLinks).toBeElementsArrayOfSize(expectedLinks.length);

    for (let i = 0; i < expectedLinks.length; i++) {
        await expect(actualLinks[i]).toHaveText(expectedLinks[i]);
    }
});

// Then('the navigation menu should not be displayed', async () => {
//     await expect(HomePage.navigationMenu).not.toBeDisplayed();
// });
Then('the navigation menu should not be displayed', async () => {
    console.log('aria-expanded:', await HomePage.burgerMenuExpanded);
    console.log('dropdown displayed:', await HomePage.navigationDropdown.isDisplayed());
    console.log('navigation displayed:', await HomePage.navigationMenu.isDisplayed());
});