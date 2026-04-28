const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];

    if (req.method === 'POST' && url === '/upload') {
        const filePath = path.join(__dirname, 'upload.txt');
        const writeStream = fs.createWriteStream(filePath);

        req.pipe(writeStream);

        writeStream.on('finish', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Файл успішно завантажено через стрім!');
        });

        writeStream.on('error', () => {
            res.writeHead(500);
            res.end('Помилка сервера');
        });
    } else {
        res.writeHead(400);
        res.end('Bad Request: Використовуйте POST на /upload');
    }
});

const port = process.argv[2] || 3001;
server.listen(port, () => {
    console.log(`Сервер запущено на порту ${port}`);
});