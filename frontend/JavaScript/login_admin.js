// =========================== login_admin.js ===========================
// Maneja el registro y login de doctores y personal administrativo

document.addEventListener("DOMContentLoaded", () => {
  const formRegister = document.getElementById("form-register-admin");
  const formLogin = document.getElementById("form-login-admin");

  // =====================================================
  // ✅ FUNCIÓN PARA MOSTRAR MENSAJES DENTRO DEL FORMULARIO
  // =====================================================
  function showMessage(formSelector, message, isError = true) {
    const form = document.querySelector(formSelector);
    let msg = form.querySelector(".form-message");

    if (!msg) {
      msg = document.createElement("div");
      msg.classList.add("form-message");
      form.appendChild(msg);
    }

    msg.textContent = message;
    msg.style.color = isError ? "#ff4b2b" : "#2ecc71";
    msg.style.textAlign = "center";
    msg.style.marginTop = "10px";
    msg.style.fontWeight = "500";
  }

  // ==================== REGISTRO ====================
  formRegister.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("register-name").value.trim();
    const correo = document.getElementById("register-email").value.trim();
    const contraseña = document.getElementById("register-password").value.trim();
    const tipo = document.getElementById("register-rol").value;

    if (!nombre || !correo || !contraseña || !tipo) {
      showMessage("#form-register-admin", "⚠️ Por favor complete todos los campos.");
      return;
    }

    try {
      const res = await fetch("/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email: correo,
          password: contraseña,
          role: tipo,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        showMessage("#form-register-admin", `✅ Registro exitoso como ${tipo}`, false);
        formRegister.reset();
      } else {
        showMessage("#form-register-admin", `❌ ${data.error || "No se pudo registrar"}`);
      }
    } catch (err) {
      console.error("❌ Error de conexión:", err);
      showMessage("#form-register-admin", "❌ Error al conectar con el servidor.");
    }
  });

  // ==================== LOGIN ====================
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const correo = document.getElementById("login-email").value.trim();
    const contraseña = document.getElementById("login-password").value.trim();
    const tipo = document.getElementById("login-rol").value;

    if (!correo || !contraseña || !tipo) {
      showMessage("#form-login-admin", "⚠️ Por favor complete todos los campos.");
      return;
    }

    try {
      const res = await fetch("/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: correo, password: contraseña, role: tipo }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Login exitoso
        showMessage("#form-login-admin", `✅ Inicio de sesión exitoso`, false);

        // Guardamos la sesión temporalmente
        sessionStorage.setItem("usuario", JSON.stringify(data));

        // Redirigir al dashboard correspondiente
        console.log("🔍 Datos de respuesta del backend:", data);
        setTimeout(() => {
          if (data.redirect) {
            window.location.href = data.redirect;
          } else {
            showMessage("#form-login-admin", "⚠️ Rol no reconocido.");
          }
        }, 1000);
      } else {
        showMessage("#form-login-admin", `❌ ${data.error || "No se pudo iniciar sesión"}`);
      }
    } catch (err) {
      console.error("❌ Error de conexión:", err);
      showMessage("#form-login-admin", "❌ Error al conectar con el servidor.");
    }
  });

  // Limpiar formulario al cargar la página
  const form = document.getElementById("form-login");
  if (form) form.reset();
});
