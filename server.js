const http = require('http');
const fs = require('fs');
const path = require('path');


const pathToIndex = path.join(__dirname, 'static', 'index.html');
const indexHtmlFile = fs.readFileSync(pathToIndex);

const pathToCss = path.join(__dirname, 'static', 'style.css');
const cssFile = fs.readFileSync(pathToCss);

const pathToJs = path.join(__dirname, 'static', 'script.js');
const jsFile = fs.readFileSync(pathToJs);

const server = http.createServer((req,res) => {
if(req.url === '/'){
    return res.end(indexHtmlFile);
}

if(req.url === '/style.css'){
    return res.end(cssFile);
}

if(req.url === '/script.js'){
    return res.end(jsFile);
}
res.statusCode = 404;
return res.end('Error 404');
});

server.listen(3000);

const {Server} = require("socket.io");
const io = new Server(server);

io.on('connection', (socket) =>{
   console.log('a user connected. id - ' + socket.id);
   socket.on('new_message', (message) => {
     io.emit('message', message);
   });
});


