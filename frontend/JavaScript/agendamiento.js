// ==================== AGENDAMIENTO.JS ====================
// Maneja el agendamiento de citas por parte del paciente

document.addEventListener("DOMContentLoaded", function () {
  // -------------------- REFERENCIAS -------------------- //
  const form = document.querySelector("form");
  const modal = document.getElementById("modal");
  const detalles = document.getElementById("detallesCita");
  const btnCerrarModal = document.getElementById("cerrarModal");
  const btnInicio = document.getElementById("btnInicio");
  const btnCerrarSesion = document.getElementById("btnCerrarSesion");

  // -------------------- VERIFICAR SESIÓN -------------------- //
  const usuario = JSON.parse(sessionStorage.getItem("usuario"));
  if (!usuario) {
    alert("Por favor, inicia sesión antes de agendar una cita.");
    window.location.replace("../inicio.html");
    return;
  }

  // -------------------- EVENTO SUBMIT -------------------- //
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const cita = {
      paciente_id: usuario.id,
      usuarioEmail: usuario.correo,
      nombre: form.nombre.value.trim(),
      tipoDocumento: form.tipoDocumento.value,
      documento: form.documento.value.trim(),
      eps: form.eps.value,
      especialidad: form.especialidad.value,
      fecha: form.fecha.value,
      hora: form.hora.value,
      modalidad: form.modalidad.value,
      observaciones: form.observaciones.value.trim(),
    };

    if (!cita.nombre || !cita.documento || !cita.fecha || !cita.hora) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    try {
      // Enviar la cita al backend
      const response = await fetch("http://localhost:3000/api/citas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cita),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Error al agendar la cita.");

      // Mostrar los detalles de confirmación en el modal
      detalles.innerHTML = `
        <h3>✅ Cita registrada exitosamente</h3>
        <p><strong>Nombre:</strong> ${cita.nombre}</p>
        <p><strong>Documento:</strong> ${cita.tipoDocumento} - ${cita.documento}</p>
        <p><strong>EPS:</strong> ${cita.eps}</p>
        <p><strong>Especialidad:</strong> ${cita.especialidad}</p>
        <p><strong>Fecha y hora:</strong> ${cita.fecha} ${cita.hora}</p>
        <p><strong>Modalidad:</strong> ${cita.modalidad}</p>
        <p><strong>Observaciones:</strong> ${cita.observaciones || "Ninguna"}</p>
      `;
      modal.style.display = "block";
    } catch (error) {
      console.error("❌ Error al enviar la cita:", error);
      alert("Error al conectar con el servidor o registrar la cita.");
    }
  });

  // -------------------- CERRAR MODAL -------------------- //
  btnCerrarModal.addEventListener("click", () => {
    modal.style.display = "none";
    form.reset();
  });

  // -------------------- NAVEGACIÓN -------------------- //
  btnInicio.addEventListener("click", () => {
    window.location.replace("../inicio.html");
  });

  btnCerrarSesion.addEventListener("click", () => {
    sessionStorage.removeItem("usuario");
    alert("Sesión cerrada correctamente.");
    window.location.replace("../inicio.html");
  });
});
