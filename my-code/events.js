const EventEmitter = require('events');

const custom = new EventEmitter();

custom.on('response',(name,id) => {
    console.log(`data is here and the name is: ${name} with the id: ${id}`);
})

custom.on('response',() => {
    console.log(`Random data`);
})

custom.emit('response','john', 34);