const {readFile , writeFile} = require('fs');

//We can even avoid this step by adding .promises at the end of require('fs')  === require('fs').promises then simply writeFile,readFile will turn into promises
const util = require('util');
const readFilePromise = util.promisify(readFile);
const writeFilePromise = util.promisify(writeFile);

const start = async() => {
    try
    {
        const first = await readFilePromise('./content/first.txt','utf8');
        const second = await readFilePromise('./content/second.txt','utf8');
        writeFilePromise('./content/result-mindbomb',`This is Awesome: ${first}, ${second}`);
        console.log(first,second);
    }
    catch (error)
    {
        console.log(error)
    }
}

start();


// const {readFile} = require('fs');

// const getText = (path) => {
//     return new Promise((resolve,reject) => {
//         readFile(path,'utf8',(err,res) => {
//             if(err) reject(err);
//             else resolve(res);
//         })
//     })
// }

// getText('./content/first.txt')
//     .then((result) => console.log(result))
//     .catch((err) => console.log(err));


