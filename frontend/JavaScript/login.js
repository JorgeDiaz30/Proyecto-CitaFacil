console.log("✅ login.js cargado correctamente");

document.addEventListener("DOMContentLoaded", () => {
  const formSignIn = document.querySelector(".sign-in");
  const formSignUp = document.querySelector(".sign-up");

  // =================== FUNCIÓN DE MENSAJE ===================
  // Muestra un mensaje dentro del formulario (verde o rojo)
  function showMessage(formSelector, message, isError = true) {
    const form = document.querySelector(formSelector);
    let msg = form.querySelector(".form-message");
    if (!msg) {
      msg = document.createElement("div");
      msg.classList.add("form-message");
      form.appendChild(msg);
    }
    msg.textContent = message;
    msg.style.color = isError ? "#ff4b2b" : "#2ecc71"; // rojo o verde
    msg.style.textAlign = "center";
    msg.style.marginTop = "10px";
  }

  // =================== REGISTRO ===================
  formSignUp.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nombre = document.getElementById("register-name").value.trim();
    const correo = document.getElementById("register-email").value.trim();
    const contraseña = document.getElementById("register-password").value.trim();

    if (!nombre || !correo || !contraseña) {
      showMessage(".sign-up", "Completa todos los campos.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/usuarios/registro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, contraseña }),
      });
      const data = await res.json();

      if (!res.ok) {
        showMessage(".sign-up", data.error || "Error al registrarse");
        return;
      }

      showMessage(".sign-up", "✅ Registro exitoso.", false);
      setTimeout(() => {
        container.classList.remove("active", "sign-up-mode");
        const loginEmail = document.getElementById("login-email");
        if (loginEmail) loginEmail.value = correo;
        loginEmail.focus();
      }, 1000);
    } catch (err) {
      console.error("❌ Error en registro:", err);
      showMessage(".sign-up", "Error de conexión.");
    }
  });

  // =================== LOGIN ===================
  formSignIn.addEventListener("submit", async (e) => {
    e.preventDefault();
    const correo = document.getElementById("login-email").value.trim();
    const contraseña = document.getElementById("login-password").value.trim();

    if (!correo || !contraseña) {
      showMessage(".sign-in", "Completa todos los campos.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, contraseña }),
      });
      const data = await res.json();

      if (!res.ok) {
        showMessage(".sign-in", data.error || "Correo o contraseña incorrectos");
        return;
      }

      showMessage(".sign-in", `Bienvenido, ${data.nombre}!`, false);
      sessionStorage.setItem("usuario", JSON.stringify(data));

      setTimeout(() => {
        window.location.replace("perfil.html");
      }, 1000);
    } catch (err) {
      console.error("❌ Error en login:", err);
      showMessage(".sign-in", "Error de conexión.");
    }
  });

  // =================== REDIRECCIÓN AL INICIO ===================
  const titulo = document.getElementById("titulo-citafacil");
  if (titulo) {
    titulo.style.cursor = "pointer"; // cambia el cursor al pasar
    titulo.addEventListener("click", () => {
      window.location.href = "inicio.html"; // redirige al hacer clic
    });
  }

  // =================== LIMPIAR SESIÓN AL ENTRAR ===================
  // 🔹 Esto borra cualquier sesión activa y limpia los campos
  sessionStorage.removeItem("usuario");

  // 🔹 Limpia los campos del formulario (correo y contraseña vacíos)
  const formLogin = document.getElementById("form-login");
  if (formLogin) formLogin.reset();
});
