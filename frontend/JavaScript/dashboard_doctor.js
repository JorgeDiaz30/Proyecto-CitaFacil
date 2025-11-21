// ======================= DASHBOARD_DOCTOR.JS =======================
// Controla el comportamiento del panel del doctor

document.addEventListener("DOMContentLoaded", async () => {
  console.log("🩺 Panel del doctor cargado correctamente");

  const agendaBtn = document.getElementById("agendaBtn");
  const pacientesBtn = document.getElementById("pacientesBtn");
  const perfilBtn = document.getElementById("perfilBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  const agendaPanel = document.getElementById("agendaPanel");
  const pacientesPanel = document.getElementById("pacientesPanel");
  const perfilPanel = document.getElementById("perfilPanel");

  // --- Panel switching ---
  function mostrarPanel(panel) {
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    panel.classList.add("active");
  }

  agendaBtn.addEventListener("click", () => mostrarPanel(agendaPanel));
  pacientesBtn.addEventListener("click", () => mostrarPanel(pacientesPanel));
  perfilBtn.addEventListener("click", () => mostrarPanel(perfilPanel));

  // --- Cerrar sesión ---
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("doctor");
    window.location.href = "login_admin.html";
  });

  // --- PERFIL DEL DOCTOR ---
  const inputs = document.querySelectorAll("#perfilForm input");
  const editarBtn = document.getElementById("editarPerfil");
  const guardarBtn = document.getElementById("guardarPerfil");
  const cancelarBtn = document.getElementById("cancelarEdicion");
  const mensaje = document.getElementById("mensajePerfil");

  // Simulación de datos (en la práctica, vendrían del backend)
  const doctor = {
    nombre: "Dr. Juan Pérez",
    especialidad: "Cardiología",
    correo: "juan.perez@citafacil.com",
    horario: "Lunes a Viernes - 8:00am a 4:00pm"
  };

  // Cargar datos en inputs
  document.getElementById("nombreDoctor").value = doctor.nombre;
  document.getElementById("especialidadDoctor").value = doctor.especialidad;
  document.getElementById("correoDoctor").value = doctor.correo;
  document.getElementById("horarioDoctor").value = doctor.horario;

  // --- Editar perfil ---
  editarBtn.addEventListener("click", () => {
    inputs.forEach(input => input.removeAttribute("readonly"));
    editarBtn.style.display = "none";
    guardarBtn.style.display = "inline-block";
    cancelarBtn.style.display = "inline-block";
  });

  // --- Cancelar edición ---
  cancelarBtn.addEventListener("click", () => {
    inputs.forEach(input => input.setAttribute("readonly", true));
    guardarBtn.style.display = "none";
    cancelarBtn.style.display = "none";
    editarBtn.style.display = "inline-block";
    mostrarMensaje("Cambios cancelados", "error");
  });

  // --- Guardar perfil ---
  guardarBtn.addEventListener("click", async () => {
    const updatedDoctor = {
      nombre: document.getElementById("nombreDoctor").value,
      especialidad: document.getElementById("especialidadDoctor").value,
      correo: document.getElementById("correoDoctor").value,
      horario: document.getElementById("horarioDoctor").value,
    };

    try {
      console.log("Datos actualizados:", updatedDoctor);
      mostrarMensaje("Perfil actualizado correctamente", "exito");
    } catch (err) {
      mostrarMensaje("Error al guardar los cambios", "error");
    }

    inputs.forEach(input => input.setAttribute("readonly", true));
    guardarBtn.style.display = "none";
    cancelarBtn.style.display = "none";
    editarBtn.style.display = "inline-block";
  });

  // --- Función mensaje ---
  function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje-perfil ${tipo === "error" ? "mensaje-error" : "mensaje-exito"}`;
    mensaje.style.display = "block";
    setTimeout(() => mensaje.style.display = "none", 3000);
  }
});
