const names = require('./names');
const sayhi = require('./utils');
console.log(names);
require('./mindbomb');
sayhi(names.john)
sayhi(names.peter)
sayhi('Parteek')