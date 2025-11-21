console.log("✅ inicio.js cargado correctamente");

// ==================== SLIDER AUTOMÁTICO ====================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  let index = 0;

  if (slides && images.length > 0) {
    setInterval(() => {
      index++;
      if (index >= images.length) index = 0;
      slides.style.transform = `translateX(-${index * 100}%)`;
      slides.style.transition = "transform 1s ease";
    }, 5000); // cambia cada 5 segundos
  }
});

// ==================== USUARIO LOGUEADO ====================
function usuarioLogueado() {
  return sessionStorage.getItem("usuario") !== null;
}

// Evitar que el navegador muestre caché de páginas sensibles
window.addEventListener("pageshow", () => {
  if (usuarioLogueado()) {
    console.log("Usuario ya logueado.");
  }
});

// ------------------- BOTÓN "AGENDAR CITA" -------------------
const btnAgendar = document.getElementById("btn-agendar");
if (btnAgendar) {
  btnAgendar.addEventListener("click", (e) => {
    e.preventDefault();
    if (usuarioLogueado()) {
      window.location.href = "perfil.html"; // Dirige a perfil si ya está logueado
    } else {
      alert("Por favor, inicia sesión antes de agendar una cita.");
      window.location.href = "login.html";
    }
  });
}

// ------------------- BOTÓN "REGISTRARME" -------------------
const btnRegistrar = document.getElementById("btn-registrar");
if (btnRegistrar) {
  btnRegistrar.addEventListener("click", (e) => {
    e.preventDefault();
    // Limpiar cualquier sesión anterior
    sessionStorage.removeItem("usuario");
    window.location.href = "login.html";
  });
}

// ------------------- BOTÓN "INGRESAR" -------------------
const btnIngresar = document.getElementById("btn-ingresar");
if (btnIngresar) {
  btnIngresar.addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.removeItem("usuario");
    window.location.href = "login.html";
  });
}

// ==================== SIDEBAR (MENÚ LATERAL) ====================
const sidebar = document.getElementById("mySidebar");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".closebtn");

// Función para abrir la barra lateral
function openMenu() {
  if (sidebar) {
    sidebar.style.width = "250px"; // ancho visible
  }
}

// Función para cerrar la barra lateral
function closeMenu() {
  if (sidebar) {
    sidebar.style.width = "0";
  }
}

// Eventos del menú y botón de cierre
if (menuBtn) {
  menuBtn.addEventListener("click", openMenu);
}

if (closeBtn) {
  closeBtn.addEventListener("click", closeMenu);
}

// Cierra la sidebar si se hace clic fuera de ella
window.addEventListener("click", (e) => {
  if (sidebar && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
    sidebar.style.width = "0";
  }
});
