const express = require('express');
const sql = require('mssql');
const app = express();

app.use(express.static('public'));
app.use(express.json()); // Necesario para recibir datos JSON

const dbConfig = {
    user: 'sa',
    password: '12345', 
    server: '127.0.0.1', 
    database: 'SistemaAsistencia', 
    port: 1433,
    options: { encrypt: true, trustServerCertificate: true, instanceName: 'SQLEXPRESS' }
};

const authMiddleware = (req, res, next) => {
    if (req.headers['x-auth-token'] === 'admin123') next();
    else res.status(401).json({ error: "No autorizado" });
};

// RUTA CORREGIDA: Obtiene datos con descripción de retardo y justificación
app.get('/api/asistencia', authMiddleware, async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        const result = await pool.request().query(`
            SELECT 
                A.id_asistencia,
                U.nombre, 
                C.descripcion AS tipo_retardo, 
                CASE WHEN A.justificado = 1 THEN 'SÍ' ELSE 'NO' END AS justificado
            FROM Usuarios U 
            INNER JOIN Asistencias A ON U.id = A.usuario_id
            INNER JOIN Cat_TipoRetardo C ON A.id_tipo = C.id_tipo`);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
    sql.connect(dbConfig).then(() => console.log("✅ Conexión exitosa a SQL Server"));
});