// =================== routes/users.js ===================
const express = require("express");
const router = express.Router();
const db = require("../db");

// ==================== REGISTRO ====================
router.post("/register", (req, res) => {
  let { nombre, email, password, role } = req.body;

  if (!nombre || !email || !password || !role) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  // Normalizar rol para que sea consistente en la base de datos
  role = role.toLowerCase();
  if (role === "doctor") role = "doctor";
  else if (role === "administrativo" || role === "admin") role = "admin";
  else return res.status(400).json({ error: "Rol inválido" });

  const query = "INSERT INTO users (nombre, email, password, role) VALUES (?, ?, ?, ?)";
  db.run(query, [nombre, email, password, role], function (err) {
    if (err) {
      if (err.message.includes("UNIQUE constraint failed")) {
        return res.status(400).json({ error: "El correo ya está registrado" });
      }
      return res.status(500).json({ error: "Error al registrar usuario" });
    }

    res.json({
      id: this.lastID,
      nombre,
      email,
      role,
      message: "Usuario registrado correctamente",
    });
  });
});

// ==================== LOGIN ====================
router.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  const query = "SELECT * FROM users WHERE email = ?";
  db.get(query, [email], (err, usuario) => {
    if (err) return res.status(500).json({ error: "Error al consultar la base de datos" });
    if (!usuario) return res.status(400).json({ error: "Usuario no encontrado" });

    // Verificar contraseña
    if (usuario.password !== password) {
      return res.status(400).json({ error: "Contraseña incorrecta" });
    }

    // Normalizar rol para comparación
    const rolIngresado = role.toLowerCase();
    const rolUsuario = usuario.role.toLowerCase();

    if (rolIngresado !== rolUsuario) {
      return res.status(400).json({ error: "Rol incorrecto" });
    }

    // Determinar página de redirección según rol
    let redirect;
    if (rolUsuario === "doctor") redirect = "dashboard_doctor.html";
    else if (rolUsuario === "admin") redirect = "dashboard.html";

    res.json({
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      role: rolUsuario,
      redirect,
    });
  });
});

module.exports = router;
