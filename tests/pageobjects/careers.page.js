const Page = require('./page');

class CareersPage extends Page {
    open(){
        return super.open('/careers');
    }
    get heading() {
        return $('h2.remove-heading-style.scaling-of-text-wrapper');
    }
    get searchJobButton() {
        return $$('a.button-body=Start Your Search Here');
    }
}

module.exports = new CareersPage();
