const express = require('express');
const sql = require('mssql');
const path = require('path');
const app = express();

app.use(express.static('public'));

// Configuración validada para tu instancia SQLEXPRESS
const dbConfig = {
    user: 'sa',
    password: '12345', 
    server: '127.0.0.1', 
    database: 'SistemaAsistencia', 
    port: 1433,
    options: {
        encrypt: true,
        trustServerCertificate: true,
        instanceName: 'SQLEXPRESS' 
    }
};

// Middleware de seguridad exigido
const authMiddleware = (req, res, next) => {
    if (req.headers['x-auth-token'] === 'admin123') next();
    else res.status(401).json({ error: "No autorizado" });
};

// Ruteo para obtener la asistencia
app.get('/api/asistencia', authMiddleware, async (req, res) => {
    try {
        await sql.connect(dbConfig);
        const result = await sql.query`
            SELECT U.id, U.nombre, A.retardo 
            FROM Usuarios U 
            INNER JOIN Asistencias A ON U.id = A.usuario_id`;
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
    sql.connect(dbConfig)
        .then(() => console.log("✅ Conexión exitosa a SQL Server"))
        .catch(err => console.log("❌ Error:", err.message));
});