const express = require('express');
const router = express.Router();
const db = require('../db');

// Listar pacientes
router.get('/', (req, res) => {
  const sql = 'SELECT id, nombre, correo, telefono, documento FROM pacientes';
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Obtener paciente por email o id (soporte simple)
router.get('/buscar', (req, res) => {
  const { email, id } = req.query;
  if (email) {
    db.get('SELECT * FROM pacientes WHERE correo = ?', [email], (err,row)=> {
      if (err) return res.status(500).json({ error: err.message });
      return res.json(row || {});
    });
  } else if (id) {
    db.get('SELECT * FROM pacientes WHERE id = ?', [id], (err,row)=> {
      if (err) return res.status(500).json({ error: err.message });
      return res.json(row || {});
    });
  } else {
    res.status(400).json({ error: 'Falta email o id' });
  }
});

module.exports = router;
