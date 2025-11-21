
CitaFácil - Backend listo
=========================

Coloca este proyecto y ejecuta:
npm install
npm run start

Endpoints:
- POST /api/usuarios/registro
- POST /api/login
- GET  /api/doctores
- GET  /api/medicos
- GET  /api/pacientes
- GET  /api/pacientes/buscar?email=... or ?id=...
- GET  /api/especialidades
- GET  /api/horarios/medico/:id
- GET  /api/citas?usuarioEmail=...&paciente_id=...&medico_id=...
- POST /api/citas
- POST /api/citas/:id/cancelar

