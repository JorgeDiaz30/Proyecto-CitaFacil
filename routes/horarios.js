const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/medico/:medicoId', (req, res) => {
  const sql = 'SELECT id, dia_semana, hora_inicio, hora_fin FROM horarios WHERE medico_id = ?';
  db.all(sql, [req.params.medicoId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
