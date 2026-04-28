const http = require('http');

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/count') {
        let totalBytes = 0;
        let totalChunks = 0;

        req.on('data', (chunk) => {
            totalBytes += chunk.length;
            totalChunks++;
        });

        req.on('end', () => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                bytes: totalBytes,
                chunks: totalChunks
            }));
        });
    } else {
        res.writeHead(404);
        res.end('Use POST /count');
    }
});

// Жорстко пропишемо порт 3007, щоб не було плутанини з аргументами
server.listen(3007, '127.0.0.1', () => {
    console.log('SERVER IS ACTIVE ON PORT 3007');
});