import express from 'express';
const app = express();
const PORT = 3000;

// Middleware basique
app.use(express.json());

// Route simple qui log les requêtes
app.use((req, res, next) => {
    console.log('📨 REQUÊTE:', req.method, req.url);
    next();
});

// Route stats
app.get('/api/stats', (req, res) => {
    console.log('✅ Route /api/stats appelée');
    res.json({ total: 2, enCours: 1, terminees: 1 });
});

// Route test
app.get('/api/test', (req, res) => {
    res.json({ message: 'Test réussi' });
});

// Route racine
app.get('/', (req, res) => {
    res.send('Serveur Express fonctionne !');
});

// Démarrer
app.listen(PORT, () => {
    console.log('🚀 Serveur Express sur http://localhost:' + PORT);
    console.log('📊 Testez: http://localhost:3000/api/stats');
});