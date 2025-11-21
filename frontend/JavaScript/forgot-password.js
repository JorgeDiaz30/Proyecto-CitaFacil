//============= forgot-password.js ==========//
// Archivo: controla slider, sidebar (abrir/cerrar/cerrar al clicar fuera)
// y la función de recuperar contraseña. Comentarios EXPLICATIVOS línea a línea.

// ----------------- Espera a que el DOM esté listo -----------------
// Añadimos un listener que espera a que todo el HTML esté cargado.
document.addEventListener("DOMContentLoaded", () => {
  // Busca el contenedor que contiene todas las imágenes del slider.
  const slides = document.querySelector(".slides");
  // Selecciona todas las etiquetas <img> dentro del contenedor .slides.
  const images = document.querySelectorAll(".slides img");
  // Índice que indica qué imagen mostramos actualmente (0 = primera).
  let index = 0;

  // Si existe el contenedor y hay al menos una imagen, inicializamos el slider.
  if (slides && images.length > 0) {
    // setInterval ejecuta la función repetidamente cada X milisegundos.
    setInterval(() => {
      index++; // avanzamos al siguiente índice
      // Si superamos la última imagen, volvemos al inicio (efecto bucle).
      if (index >= images.length) index = 0;
      // Movemos horizontalmente el contenedor .slides para mostrar la imagen correcta.
      // Cada imagen ocupa 100% del ancho, por eso multiplicamos index * 100.
      slides.style.transform = `translateX(-${index * 100}%)`;
      // Añadimos una transición para que el movimiento sea suave (1 segundo).
      slides.style.transition = "transform 1s ease";
    }, 5000); // <-- intervalo: 5000 ms = 5 segundos entre cada cambio
  }

  // ----------------- Cerrar sidebar al clicar fuera (listener global) -----------------
  // Obtenemos la referencia al sidebar para usarla en el listener.
  const sidebar = document.getElementById("mySidebar");
  // Obtenemos el botón de menú (para evitar cerrarlo si clicamos en él).
  const menuBtn = document.querySelector(".menu-btn");

  // Listener global de clics en el documento (se ejecuta por cada clic en la página).
  document.addEventListener("click", (e) => {
    // Si no existe el sidebar, no hacemos nada.
    if (!sidebar) return;

    // Determinamos si el sidebar está "abierto".
    // Comprobamos: o el ancho inline es "250px" o el atributo data-open está en "true".
    const isOpen =
      sidebar.style.width === "250px" || sidebar.getAttribute("data-open") === "true";

    // Si el sidebar está abierto y el clic NO ocurrió dentro del sidebar
    // y además el clic NO fue en el botón de menú, entonces cerramos el sidebar.
    if (isOpen && !sidebar.contains(e.target) && e.target !== menuBtn) {
      closeMenu(); // llamamos a la función que lo cierra
    }
  });
}); // Fin del DOMContentLoaded

// ----------------- FUNCIONES PARA ABRIR Y CERRAR EL SIDEBAR -----------------

// Función que abre el sidebar.
// (Esta función está referenciada desde tu HTML con onclick="openMenu()")
function openMenu() {
  // Buscamos el elemento con id "mySidebar".
  const sidebar = document.getElementById("mySidebar");
  // Si existe, le ponemos ancho 250px para que sea visible.
  if (sidebar) {
    sidebar.style.width = "250px";         // cambia el ancho inline para mostrarlo
    sidebar.setAttribute("data-open", "true"); // marcamos atributo para saber que está abierto
  }
}

// Función que cierra el sidebar.
// (Referenciada desde tu HTML con onclick="closeMenu()")
function closeMenu() {
  // Buscamos el elemento con id "mySidebar".
  const sidebar = document.getElementById("mySidebar");
  // Si existe, ponemos ancho 0 para ocultarlo.
  if (sidebar) {
    sidebar.style.width = "0";             // oculta el sidebar
    sidebar.setAttribute("data-open", "false"); // marcamos atributo que indica cerrado
  }
}

// ----------------- EVITAR QUE CLICS INTERNOS CIERREN EL SIDEBAR -----------------
// Opcional: si haces clic dentro del sidebar (en enlaces), evita que ese clic
// "burbujee" hasta el documento y dispare el listener que lo cerraría.
const sidebarElem = document.getElementById("mySidebar");
if (sidebarElem) {
  // Añadimos un listener que detiene la propagación del clic.
  sidebarElem.addEventListener("click", (e) => {
    e.stopPropagation(); // el clic se queda dentro del sidebar, no llega al document
  });
}

// ----------------- FUNCIÓN RECUPERAR CONTRASEÑA -----------------
// Función que se ejecuta cuando el usuario pulsa el botón "Enviar" en el formulario.
function recuperar() {
  // Selecciona el primer input de tipo email que encuentre en la página.
  const inputCorreo = document.querySelector('input[type="email"]');

  // Si no se encontró el input, avisamos y salimos.
  if (!inputCorreo) {
    alert("No se encontró el campo de correo.");
    return; // corta la ejecución aquí
  }

  // Tomamos el valor del input y le quitamos espacios al inicio y final.
  const correo = inputCorreo.value.trim();

  // Si el campo está vacío, mostramos un mensaje y devolvemos el foco al input.
  if (correo === "") {
    alert("Por favor, ingrese un correo válido");
    inputCorreo.focus(); // coloca el cursor en el input
    return; // corta la ejecución
  }

  // Aquí podrías enviar el correo al backend con fetch para procesar la recuperación.
  // Por ahora mostramos un mensaje simulado al usuario.
  alert(`Si la cuenta ${correo} existe, recibirá un enlace de recuperación en su correo.`);
}
