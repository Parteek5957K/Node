const http = require('http');

const server = http.createServer((req,res) => {
    if(req.url === '/')
    {
        res.end('This is the HomePage');
    }
    if(req.url === '/about')
    {
        res.end('This is the About section');
    }
    res.end(`
        <h1>Oops!</h1>
        <p> This doesn't Exist</p>
    `)
})

server.listen(5000); 