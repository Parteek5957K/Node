const http = require('http')

const server = http.createServer((req,res) => {
    console.log('Request Accepted');
    res.end('HomePage');
})

server.listen(5000, () => {
    console.log('Server Starts Here')
})