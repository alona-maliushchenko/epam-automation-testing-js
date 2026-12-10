const Page = require('./page');

class CareersPage extends Page {
    open(){
        return super.open('/careers');
    }
    get searchJobButton() {
        return $$('a.button-body*=Start Your Search Here');
    }
}

module.exports = new CareersPage();
