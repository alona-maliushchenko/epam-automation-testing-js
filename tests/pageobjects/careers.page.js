const Page = require('./page');

class CareersPage extends Page {
    open(){
        return super.open('/careers');
    }
    get heading() {
        return $$('h2.heading.large-preheader');
    }
    get searchJobButton() {
        return $$('div.pinned-button-ui-23')[0];
    }
}

module.exports = new CareersPage();
