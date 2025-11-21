console.log("✅ perfil.js cargado correctamente");

// ================= FUNCIÓN DE SESIÓN =================
function usuarioLogueado() {
  return sessionStorage.getItem("usuario") !== null;
}

document.addEventListener("DOMContentLoaded", async () => {
  const usuarioActual = JSON.parse(sessionStorage.getItem("usuario"));

  if (!usuarioActual) {
    // Reemplaza la página anterior en el historial
    window.location.replace("inicio.html");
    return;
  }

  const correoUsuario = usuarioActual.correo;

  // Mostrar nombre en bienvenida
  const nombreElemento = document.getElementById("nombreUsuario");
  if (nombreElemento) {
    nombreElemento.textContent = `¡Bienvenido, ${usuarioActual.nombre}!`;
  }

  // ================= BOTÓN CERRAR SESIÓN =================
  const btnCerrar = document.getElementById("cerrarSesion");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.removeItem("usuario");
      alert("Sesión cerrada correctamente.");
      window.location.replace("inicio.html");
    });
  }

  // ================= BOTÓN AGENDAR CITA =================
  const btnAgendarNav = document.getElementById("btnAgendarCitaNav");
  if (btnAgendarNav) {
    btnAgendarNav.addEventListener("click", (e) => {
      e.preventDefault();
      if (usuarioLogueado()) {
        window.location.href = "./Agendamiento.html";
      } else {
        alert("Por favor, inicia sesión antes de agendar una cita.");
        window.location.replace("login.html");
      }
    });
  }

  // ================= MOSTRAR CITAS =================
  try {
    const correoCodificado = encodeURIComponent(correoUsuario);
    const resCitas = await fetch(`http://localhost:3000/api/citas?usuarioEmail=${correoCodificado}`);

    let citas = [];
    if (resCitas.ok) citas = await resCitas.json();
    else console.warn("⚠️ No se pudieron obtener las citas desde el backend.");

    const tarjetas = document.querySelector(".tarjetas");
    if (tarjetas) {
      const contenedorCitas = document.createElement("div");
      contenedorCitas.classList.add("tarjeta");
      contenedorCitas.innerHTML = "<h3>🩺 Citas Médicas Pendientes</h3>";

      if (!citas || citas.length === 0) {
        contenedorCitas.innerHTML += `
          <p>No tienes citas próximas registradas.</p>
          <button id="btnAgendarNuevaCita" class="btn btn-primary">Agendar nueva cita</button>
        `;
      } else {
        citas.forEach((cita, index) => {
          contenedorCitas.innerHTML += `
            <div class="cita-individual">
              <h4>Cita ${index + 1}</h4>
              <p><strong>Nombre:</strong> ${cita.nombre}</p>
              <p><strong>Documento:</strong> ${cita.tipoDocumento} - ${cita.documento}</p>
              <p><strong>EPS:</strong> ${cita.eps}</p>
              <p><strong>Especialidad:</strong> ${cita.especialidad}</p>
              <p><strong>Fecha y hora:</strong> ${cita.fecha} ${cita.hora}</p>
              <p><strong>Modalidad:</strong> ${cita.modalidad}</p>
              <p><strong>Observaciones:</strong> ${cita.observaciones || "Ninguna"}</p>
            </div>
          `;
        });
      }

      tarjetas.prepend(contenedorCitas);

      const btnAgendarNueva = document.getElementById("btnAgendarNuevaCita");
      if (btnAgendarNueva) {
        btnAgendarNueva.addEventListener("click", () => {
          if (usuarioLogueado()) {
            window.location.href = "./Agendamiento.html";
          } else {
            alert("Por favor, inicia sesión antes de agendar una cita.");
            window.location.replace("login.html");
          }
        });
      }
    }
  } catch (err) {
    console.error("Error al cargar citas:", err);
  }
});
