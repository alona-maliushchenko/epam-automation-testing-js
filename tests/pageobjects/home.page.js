const Page = require('./page');

class HomePage extends Page {
    open(){
        return super.open('/');
    }
    get logo() {
        return $('div.header__logo-container a');
    }
    get burgerMenu() {
        return $('.hamburger-menu__button');
    }
    get navigationMenu() {
        return $('div.os-content');
    }
    get navigationLinks() {
        return this.navigationMenu.$$('.hamburger-menu__item.item--collapsed');
    }
}
module.exports = new HomePage();