import express from "express";
import pkg from "pg";
import cors from "cors";

const { Pool } = pkg;
const app = express();
const PORT = 3000;

// PostgreSQL Configuration
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "brample_db",
  password: "Flysen23",
  port: 5432,
});

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/api/test", (req, res) => {
  console.log("✅ GET /api/test appelé");
  res.json({ message: "Backend Brample works!" });
});

// Stats route
app.get("/api/stats", async (req, res) => {
  try {
    console.log("✅ GET /api/stats appelé");
    const totalResult = await pool.query("SELECT COUNT(*) FROM demandes");
    const enCoursResult = await pool.query("SELECT COUNT(*) FROM demandes WHERE status = 'en_cours'");
    const termineesResult = await pool.query("SELECT COUNT(*) FROM demandes WHERE status = 'en_attente'");

    res.json({
      total: parseInt(totalResult.rows[0].count),
      enCours: parseInt(enCoursResult.rows[0].count),
      terminees: parseInt(termineesResult.rows[0].count)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route pour récupérer toutes les demandes
app.get("/api/demandes", async (req, res) => {
  try {
    console.log("✅ GET /api/demandes appelé");
    const result = await pool.query("SELECT * FROM demandes ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route pour créer une nouvelle demande
app.post("/api/demandes", async (req, res) => {
  try {
    console.log("📥 Nouvelle demande reçue:", req.body);
    
    const { titre, description, type_demande, priorite } = req.body;
    
    // Validation des données
    if (!titre || !description || !type_demande || !priorite) {
      return res.status(400).json({ 
        success: false, 
        error: "Tous les champs sont obligatoires" 
      });
    }
    
    // Générer le numéro automatique
    const countResult = await pool.query(
      "SELECT COUNT(*) FROM demandes WHERE DATE(created_at) = CURRENT_DATE"
    );
    const count = parseInt(countResult.rows[0].count) + 1;
    const numero = `DEM-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${count.toString().padStart(3, "0")}`;

    console.log("📊 Numéro généré:", numero);
    
    const result = await pool.query(
      `INSERT INTO demandes (user_id, numero, titre, description, type_demande, priorite, status) 
       VALUES (1, $1, $2, $3, $4, $5, 'en_cours') RETURNING *`,
      [numero, titre, description, type_demande, priorite]
    );
    
    console.log("✅ Demande créée en base:", result.rows[0]);
    
    res.json({ 
      success: true, 
      message: "Demande créée avec succès",
      demande: result.rows[0]
    });
  } catch (error) {
    console.error("❌ Erreur création demande:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Route pour debug
app.get("/api/routes", (req, res) => {
  const routes = [
    "GET  /api/test",
    "GET  /api/stats", 
    "GET  /api/demandes",
    "POST /api/demandes"
  ];
  res.json({ routes: routes });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server started on http://localhost:${PORT}`);
  console.log(`📊 API disponible sur http://localhost:${PORT}/api/test`);
  console.log(`📋 Routes disponibles sur http://localhost:${PORT}/api/routes`);
});