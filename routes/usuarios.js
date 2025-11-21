// =========================== usuarios.js ========================

const express = require('express');           
const router = express.Router();              
const db = require('../db');                  
const bcrypt = require('bcrypt');             


// =======================================================
// 🟩 REGISTRO DE USUARIO
// =======================================================
router.post('/registro', async (req, res) => {         
  const { nombre, correo, contraseña, tipo } = req.body; 

  if (!nombre || !correo || !contraseña) {              
    return res.status(400).json({ error: 'Faltan datos' }); 
  }

  try {
    const hash = await bcrypt.hash(contraseña, 10);
    const sql = 'INSERT INTO usuarios (nombre, correo, contraseña, tipo) VALUES (?, ?, ?, ?)';
    
    db.run(sql, [nombre, correo, hash, tipo || 'paciente'], function (err) {
      if (err) {                                       
        console.error('❌ Error al registrar usuario:', err.message); 
        return res.status(500).json({ error: 'Error al crear usuario', details: err.message }); 
      }

      console.log(`✅ Usuario registrado correctamente: ${correo}`); 
      res.json({
        success: true,
        id: this.lastID,           
        nombre,                    
        correo,                    
        tipo: tipo || 'paciente',
        message: 'Usuario registrado correctamente'
      });
    });
  } catch (e) {                                       
    console.error('❌ Error en registro:', e.message); 
    res.status(500).json({ error: e.message });        
  }
});


// =======================================================
// 🟦 LOGIN DE USUARIO
// =======================================================
router.post('/login', (req, res) => {                    
  const { correo, contraseña } = req.body;               

  if (!correo || !contraseña) {                          
    return res.status(400).json({ error: 'Faltan datos' }); 
  }

  const sql = 'SELECT * FROM usuarios WHERE correo = ?';
  
  db.get(sql, [correo], async (err, row) => {
    if (err) {                                           
      console.error('❌ Error al buscar usuario:', err.message);
      return res.status(500).json({ error: err.message }); 
    }

    if (!row) {                                          
      console.warn(`⚠️ Intento de login con correo no registrado: ${correo}`);
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' }); 
    }

    const match = await bcrypt.compare(contraseña, row.contraseña);
    if (!match) {                                        
      console.warn(`⚠️ Contraseña incorrecta para: ${correo}`);
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' }); 
    }

    console.log(`✅ Login exitoso para: ${correo} (${row.tipo})`);

    // 🟢 Redirección según tipo de usuario
    let redirectUrl = '/inicio.html';
    if (row.tipo === 'admin') {
      redirectUrl = 'dashboard.html';
    } else if (row.tipo === 'doctor') {
      redirectUrl = '/dashboard_doctor.html';
    }

    res.json({
      success: true,
      id: row.id,             
      nombre: row.nombre,     
      correo: row.correo,     
      tipo: row.tipo,
      redirect: redirectUrl   // 👈 Redirección enviada al frontend
    });
  });
});


// =======================================================
// 🟨 RUTAS PARA DASHBOARD (ADMIN)
// =======================================================

// 📋 Obtener todos los usuarios
router.get('/', (req, res) => {
  const sql = 'SELECT id, nombre, correo, tipo, creado_at FROM usuarios';
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('❌ Error al obtener usuarios:', err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// ✏️ Actualizar un usuario (nombre, tipo, correo)
router.put('/:id', (req, res) => {
  const { nombre, correo, tipo } = req.body;
  const { id } = req.params;
  const sql = 'UPDATE usuarios SET nombre = ?, correo = ?, tipo = ? WHERE id = ?';

  db.run(sql, [nombre, correo, tipo, id], function (err) {
    if (err) {
      console.error('❌ Error al actualizar usuario:', err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: '✅ Usuario actualizado correctamente' });
  });
});

// 🗑️ Eliminar un usuario por ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM usuarios WHERE id = ?';

  db.run(sql, [id], function (err) {
    if (err) {
      console.error('❌ Error al eliminar usuario:', err.message);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: '🗑️ Usuario eliminado correctamente' });
  });
});


// =======================================================
// 🧾 EXPORTAR RUTAS
// =======================================================
module.exports = router;
