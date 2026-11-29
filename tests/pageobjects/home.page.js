const Page = require('./page');

class HomePage extends Page {
    open(){
        return super.open('/');
    }
    get logo() {
        return $('div.header__logo-container a');
    }
    get burgerMenu(){
        return $('.hamburger-menu-ui');
    }
}
module.exports = new HomePage();