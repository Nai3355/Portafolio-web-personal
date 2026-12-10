document.addEventListener("DOMContentLoaded", function () {
  const toggle   = document.getElementById("chat-toggle");
  const win      = document.getElementById("chat-window");
  const close    = document.getElementById("chat-close");
  const form     = document.getElementById("chat-form");
  const input    = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");

  if (!toggle || !win) {
    console.error("Chat: no se encontraron los elementos. Revisa los IDs.");
    return;
  }

  const respuestas = [
    { claves: ["hola","buenas","hey","saludos"],
      respuesta: "¡Hola! 👋 ¿Quieres saber sobre mis habilidades, formación o cómo contactarme?" },
    { claves: ["habilidad","habilidades","skills","sabes","program"],
      respuesta: "Mis habilidades: pensamiento analítico y resolución de problemas, programación básica de HTML/CSS/JS, diseño de bases de datos y desarrollo web con IA." },
    { claves: ["formación","formacion","estudio","estudias","carrera","técnico","tecnico"],
      respuesta: "Soy Técnico Superior Universitario en Análisis y Diseño de Sistemas (en formación)." },
    { claves: ["inglés","ingles","idioma"],
      respuesta: "Tengo inglés técnico en nivel básico-intermedio." },
    { claves: ["base","bases","datos","database"],
      respuesta: "Tengo formación en diseño de bases de datos." },
    { claves: ["ia","inteligencia","artificial"],
      respuesta: "Desarrollo aplicaciones web con inteligencia artificial." },
    { claves: ["contacto","contactar","telegram","correo","email","hablar"],
      respuesta: "Puedes contactarme por Telegram con el botón azul de abajo. 📩" },
    { claves: ["gracias","thanks"],
      respuesta: "¡De nada! 😊 Si tienes otra pregunta, aquí estoy." },
    { claves: ["adios","adiós","chao","bye"],
      respuesta: "¡Hasta luego! 👋 Gracias por visitar mi portafolio." }
  ];

  function agregarMensaje(texto, tipo) {
    const div = document.createElement("div");
    div.className = "msg " + tipo;
    div.innerHTML = texto;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function obtenerRespuesta(texto) {
    const t = texto.toLowerCase();
    for (const r of respuestas) {
      if (r.claves.some(k => t.includes(k))) return r.respuesta;
    }
    return "No estoy seguro de eso 🤔. Pregúntame por <strong>habilidades</strong>, <strong>formación</strong>, <strong>inglés</strong> o <strong>contacto</strong>.";
  }

  toggle.addEventListener("click", function () {
    win.classList.toggle("chat-hidden");
  });

  close.addEventListener("click", function () {
    win.classList.add("chat-hidden");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const texto = input.value.trim();
    if (!texto) return;
    agregarMensaje(texto, "user");
    input.value = "";
    setTimeout(function () {
      agregarMensaje(obtenerRespuesta(texto), "bot");
    }, 400);
  });
});
