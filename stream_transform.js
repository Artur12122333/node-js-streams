const http = require('http');
const fs = require('fs');
const path = require('path');
const { Transform } = require('stream');

// Створюємо потік для перетворення тексту у верхній регістр
const uppercaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const fileName = url.searchParams.get('fileName');

    // Перевіряємо шлях /upper та наявність параметра fileName
    if (url.pathname === '/upper' && fileName) {
        const filePath = path.join(__dirname, fileName);

        if (fs.existsSync(filePath)) {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            
            // Ланцюжок: Читання -> Трансформація (UPPER) -> Відповідь
            fs.createReadStream(filePath)
                .pipe(uppercaseTransform)
                .pipe(res);
        } else {
            res.writeHead(404);
            res.end('File Not Found');
        }
    } else {
        res.writeHead(400);
        res.end('Bad Request: Use /upper?fileName=file.txt');
    }
});

const port = process.argv[2] || 3000;
server.listen(port, () => {
    console.log(`Transform server started on port ${port}`);
});