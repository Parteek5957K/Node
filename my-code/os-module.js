const os = require('os');
//USer Data
const user = os.userInfo()
console.log(user);

//method run system uptime in seconds
console.log(`The System uptime is ${os.uptime()}`);

const currOs = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
}
console.log(currOs);