// =================== app.js =========================

// Importamos el framework Express, que permite crear un servidor web fácilmente.
const express = require('express');

// Importamos CORS (Cross-Origin Resource Sharing), que permite que nuestro backend
// acepte peticiones desde otros dominios (por ejemplo, desde el frontend que corre en otro puerto).
const cors = require('cors');

// Importamos 'path', un módulo nativo de Node.js que sirve para manejar rutas de archivos
// de manera compatible con todos los sistemas operativos (Windows, Linux, etc.).
const path = require('path');

// Creamos una instancia de la aplicación Express.
const app = express();

// Definimos el puerto en el que se ejecutará el servidor.
// Si existe una variable de entorno PORT, la usa (útil en despliegues como Render o Heroku),
// de lo contrario, usa el puerto 3000 por defecto.
const PORT = process.env.PORT || 3000;


// =================== MIDDLEWARES ===================

// 'app.use(cors())' habilita CORS para que cualquier cliente (como el navegador o React)
// pueda hacer solicitudes HTTP (GET, POST, PUT, DELETE) al servidor sin ser bloqueado por seguridad.
app.use(cors());

// 'express.json()' permite que Express interprete el cuerpo de las solicitudes
// que vienen en formato JSON (por ejemplo, datos enviados desde formularios o fetch).
app.use(express.json());

// 'express.urlencoded({ extended: true })' permite procesar datos enviados desde formularios HTML tradicionales.
// El parámetro 'extended: true' permite usar objetos complejos como valores.
app.use(express.urlencoded({ extended: true }));

// Servir frontend primero 
app.use(express.static(path.join(__dirname, 'frontend')));

// =================== RUTAS DE LA API ===================

// Aquí se definen las rutas principales de la API.
// Cuando se accede a '/api/usuarios', Express redirige la petición
// al archivo 'routes/usuarios.js', donde están las rutas relacionadas con los usuarios.
app.use('/api/usuarios', require('./routes/usuarios'));

// Igual que arriba, pero para las rutas relacionadas con las citas médicas.
// El archivo 'routes/citas.js' contiene las operaciones (crear cita, listar, eliminar, etc.).
app.use('/api/citas', require('./routes/citas'));

app.use('/api/pacientes', require('./routes/pacientes'));
app.use('/api/medicos', require('./routes/medicos'));
app.use('/api/users', require('./routes/users'));


// =================== SERVIR EL FRONTEND ===================

// 'express.static()' permite servir archivos estáticos (HTML, CSS, JS, imágenes, etc.)
// desde la carpeta 'frontend'. Esto convierte esa carpeta en pública.
app.use(express.static(path.join(__dirname, 'frontend')));

// Esta ruta define qué hacer cuando alguien accede a la raíz del sitio ("/").
// En este caso, se envía el archivo 'inicio.html' dentro de la carpeta 'frontend'.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'inicio.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'dashboard.html'));
});


// =================== INICIAR EL SERVIDOR ===================

// Finalmente, iniciamos el servidor para que escuche las peticiones en el puerto indicado.
// Cuando se levanta correctamente, se muestra un mensaje en la consola con la URL del servidor.
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend ejecutándose en http://localhost:${PORT}`);
});


// =================== EXPORTAR APP ===================
// (Esta línea asegura compatibilidad con otros módulos que requieran la app de Express)
module.exports = app;
