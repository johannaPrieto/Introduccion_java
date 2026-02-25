// Variables para almacenar datos del usuario
let nombreUsuario = "";
let mensajeUsuario = "";

// Escapa texto para evitar inyección HTML
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Función que captura datos del formulario y los muestra en el div de resultados
function enviar() {
  nombreUsuario = document.getElementById("nombre").value.trim();
  mensajeUsuario = document.getElementById("mensaje").value.trim();

  const resultado = document.getElementById("resultado");

  if (!nombreUsuario && !mensajeUsuario) {
    resultado.innerHTML = "<em>No hay datos para mostrar.</em>";
    resultado.classList.remove("show");
    return;
  }

  resultado.innerHTML = `<p>Hola <strong>${escapeHtml(nombreUsuario) || 'Anónimo'}</strong></p><p>${escapeHtml(mensajeUsuario)}</p>`;
  
  // Animar el resultado removiendo y añadiendo la clase show
  resultado.classList.remove("show");
  setTimeout(() => {
    resultado.classList.add("show");
  }, 10);
}

// Asignar la función al evento onclick del botón Enviar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", function() {
  const btn = document.getElementById("btnEnviar");
  if (btn) btn.onclick = enviar;
});