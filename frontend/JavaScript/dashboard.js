// ======================= DASHBOARD.JS =======================
// Controla la carga de datos y las acciones del panel administrativo o del personal médico

document.addEventListener("DOMContentLoaded", async () => {
  console.log("📊 Dashboard cargado correctamente");

  // ---------- Referencias a elementos ----------
  const tablaCitas = document.getElementById("tabla-citas");
  const cuerpoTabla = tablaCitas.querySelector("tbody");
  const filtroPaciente = document.getElementById("filtro-paciente");
  const filtroMedico = document.getElementById("filtro-medico");
  const btnActualizar = document.getElementById("btn-actualizar");
  const mensaje = document.getElementById("mensaje-dashboard");

  // ---------- Función para mostrar mensajes ----------
  function mostrarMensaje(texto, tipo = "exito") {
    mensaje.textContent = texto;
    mensaje.className = tipo === "error" ? "mensaje-error" : "mensaje-exito";
    mensaje.style.display = "block";
    setTimeout(() => (mensaje.style.display = "none"), 3000);
  }

  // ---------- Cargar pacientes ----------
  async function cargarPacientes() {
    try {
      const res = await fetch("/api/pacientes");
      if (!res.ok) throw new Error("Error al cargar pacientes");
      const pacientes = await res.json();

      filtroPaciente.innerHTML = `<option value="">Todos los pacientes</option>`;
      pacientes.forEach(p => {
        const option = document.createElement("option");
        option.value = p.id;
        option.textContent = p.nombre;
        filtroPaciente.appendChild(option);
      });
    } catch (err) {
      console.error(err);
      mostrarMensaje("Error al cargar pacientes", "error");
    }
  }

  // ---------- Cargar médicos ----------
  async function cargarMedicos() {
    try {
      const res = await fetch("/api/medicos");
      if (!res.ok) throw new Error("Error al cargar médicos");
      const medicos = await res.json();

      filtroMedico.innerHTML = `<option value="">Todos los médicos</option>`;
      medicos.forEach(m => {
        const option = document.createElement("option");
        option.value = m.id;
        option.textContent = m.nombre;
        filtroMedico.appendChild(option);
      });
    } catch (err) {
      console.error(err);
      mostrarMensaje("Error al cargar médicos", "error");
    }
  }

  // ---------- Cargar citas ----------
  async function cargarCitas() {
    try {
      const res = await fetch("/api/citas");
      if (!res.ok) throw new Error("Error al cargar citas");
      const citas = await res.json();

      // Aplicar filtros si existen
      const filtroP = filtroPaciente.value;
      const filtroM = filtroMedico.value;

      const citasFiltradas = citas.filter(c =>
        (!filtroP || c.paciente_id == filtroP) &&
        (!filtroM || c.medico_id == filtroM)
      );

      cuerpoTabla.innerHTML = "";

      if (citasFiltradas.length === 0) {
        cuerpoTabla.innerHTML = `<tr><td colspan="6">No hay citas disponibles</td></tr>`;
        return;
      }

      citasFiltradas.forEach(c => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
          <td>${c.id}</td>
          <td>${c.paciente_nombre || "Desconocido"}</td>
          <td>${c.medico_nombre || "Desconocido"}</td>
          <td>${c.fecha}</td>
          <td>${c.hora}</td>
          <td>
            <button class="btn-eliminar" data-id="${c.id}">🗑️</button>
          </td>
        `;
        cuerpoTabla.appendChild(fila);
      });
    } catch (err) {
      console.error(err);
      mostrarMensaje("Error al cargar citas", "error");
    }
  }

  // ---------- Eliminar cita ----------
  cuerpoTabla.addEventListener("click", async (e) => {
    if (e.target.classList.contains("btn-eliminar")) {
      const id = e.target.dataset.id;
      if (!confirm("¿Seguro que deseas eliminar esta cita?")) return;

      try {
        const res = await fetch(`/api/citas/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Error al eliminar cita");
        mostrarMensaje("Cita eliminada correctamente");
        cargarCitas();
      } catch (err) {
        console.error(err);
        mostrarMensaje("Error al eliminar cita", "error");
      }
    }
  });

  // ---------- Eventos ----------
  filtroPaciente.addEventListener("change", cargarCitas);
  filtroMedico.addEventListener("change", cargarCitas);
  btnActualizar.addEventListener("click", cargarCitas);

  // ---------- Inicializar ----------
  await cargarPacientes();
  await cargarMedicos();
  await cargarCitas();
});
