const Page = require('./page');

class ServicesPage extends Page {
   open(){
    return super.open('/services');
   }
    get heading () {
        return $('h1.remove-heading-style');
    }
}
module.exports = new ServicesPage();
