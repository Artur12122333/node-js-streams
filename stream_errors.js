const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const fileName = url.searchParams.get('fileName');

    // 1. Перевірка шляху та наявності параметра fileName
    if (url.pathname === '/missing-file') {
        if (!fileName) {
            res.writeHead(400);
            return res.end('Error 400: fileName parameter is missing');
        }

        const filePath = path.join(__dirname, fileName);
        const readStream = fs.createReadStream(filePath);

        // 2. Стрімінг файлу
        readStream.pipe(res);

        // 3. ОБРОБКА ПОМИЛОК (головна частина завдання)
        readStream.on('error', (err) => {
            console.error('Stream error occurred:', err.message);
            
            // Якщо сталася помилка (наприклад, файл не знайдено), відправляємо 500
            if (!res.headersSent) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error 500: A safe error message - File could not be streamed');
            }
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

const port = process.argv[2] || 3009;
server.listen(port, () => {
    console.log(`Error Handling server started on port ${port}`);
});