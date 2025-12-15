const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
        <marquee direction="left"><h1 style="color: red;">I my name is Abdusobur</h1></marquee>
        <marquee direction="right"><h1 style="color: green;">Welcome to my server!</h1></marquee>
        
        `)
})

server.listen(7000, () => {
    console.log('Listen at port 7000')
})


//const date = new Date()
//console.log(date.toLocaleDateString);