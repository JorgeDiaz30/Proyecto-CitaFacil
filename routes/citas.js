// =========================== rutas/citas.js ===============================
// Este archivo maneja todas las rutas relacionadas con la gestión de citas médicas

const express = require("express");
const router = express.Router();
const db = require("../db");

// ======================================================================
// 1️⃣ Crear tabla "citas" si no existe
// ======================================================================
// Incluye la nueva columna paciente_id como NOT NULL
db.run(`
  CREATE TABLE IF NOT EXISTS citas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    paciente_id INTEGER NOT NULL,
    usuarioEmail TEXT,
    nombre TEXT,
    tipoDocumento TEXT,
    documento TEXT,
    eps TEXT,
    especialidad TEXT,
    fecha TEXT,
    hora TEXT,
    modalidad TEXT,
    observaciones TEXT,
    estado TEXT DEFAULT 'Programada'
  )
`);

// ======================================================================
// 2️⃣ Registrar una nueva cita
// ======================================================================
router.post("/", (req, res) => {
  // Se extraen los datos enviados desde el frontend
  const {
    paciente_id,
    usuarioEmail,
    nombre,
    tipoDocumento,
    documento,
    eps,
    especialidad,
    fecha,
    hora,
    modalidad,
    observaciones,
  } = req.body;

  // Validación básica de campos obligatorios
  if (!paciente_id || !nombre || !documento || !fecha || !hora) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  // SQL de inserción con todos los campos, incluyendo paciente_id
  const insertSQL = `
    INSERT INTO citas (
      paciente_id, usuarioEmail, nombre, tipoDocumento, documento, eps,
      especialidad, fecha, hora, modalidad, observaciones, estado
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  // Se ejecuta la inserción en la base de datos
  db.run(
    insertSQL,
    [
      paciente_id,
      usuarioEmail,
      nombre,
      tipoDocumento,
      documento,
      eps,
      especialidad,
      fecha,
      hora,
      modalidad,
      observaciones,
      "Programada",
    ],
    function (err) {
      if (err) {
        console.error("❌ Error al registrar cita:", err.message);
        return res.status(500).json({ error: "Error al registrar la cita" });
      }

      // Respuesta exitosa con los datos insertados
      res.json({
        id: this.lastID,
        paciente_id,
        usuarioEmail,
        nombre,
        tipoDocumento,
        documento,
        eps,
        especialidad,
        fecha,
        hora,
        modalidad,
        observaciones,
        estado: "Programada",
      });
    }
  );
});

// ======================================================================
// 3️⃣ Listar citas (por email o todas)
// ======================================================================
router.get("/", (req, res) => {
  const { usuarioEmail } = req.query;

  let sql = "SELECT * FROM citas";
  const params = [];

  // Si se recibe un email, solo filtra las citas de ese usuario
  if (usuarioEmail) {
    sql += " WHERE usuarioEmail = ?";
    params.push(usuarioEmail);
  }

  // Devuelve todas las coincidencias
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// ======================================================================
// 4️⃣ Cancelar una cita por ID
// ======================================================================
router.post("/:id/cancelar", (req, res) => {
  const sql = "UPDATE citas SET estado = ? WHERE id = ?";

  db.run(sql, ["Cancelada", req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    if (this.changes === 0)
      return res.status(404).json({ error: "Cita no encontrada" });

    res.json({ id: Number(req.params.id), estado: "Cancelada" });
  });
});

module.exports = router;
