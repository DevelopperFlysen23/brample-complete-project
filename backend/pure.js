// Serveur Node.js pur avec import
import http from 'http';

const server = http.createServer((req, res) => {
    console.log('Requête reçue:', req.url);
    
    if (req.url === '/api/stats') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ total: 2, enCours: 1, terminees: 1 }));
        return;
    }
    
    res.writeHead(200);
    res.end('Server OK');
});

server.listen(3000, () => {
    console.log('✅ Serveur Node.js pur sur port 3000');
    console.log('🌐 Testez: http://localhost:3000/api/stats');
});