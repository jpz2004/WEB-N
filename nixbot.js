document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("chat-toggle");
  const chatBox = document.getElementById("chat-box");
  const sendBtn = document.getElementById("send-btn");
  const input = document.getElementById("user-input");
  const messages = document.getElementById("chat-messages");

  // Mostrar / ocultar chat
  toggle.addEventListener("click", () => {
    chatBox.style.display = chatBox.style.display === "block" ? "none" : "block";
  });

  // Función para enviar mensajes
  function sendMessage() {
    const msg = input.value.trim();
    if (!msg) return;

    // Usuario
    const userMsg = document.createElement("p");
    userMsg.innerHTML = `<strong>Tú:</strong> ${msg}`;
    messages.appendChild(userMsg);

    // Respuesta bot (por ahora simulada)
    const botMsg = document.createElement("p");
    botMsg.innerHTML = `<strong>NixBot:</strong> Interesante 🤔, pronto aprenderé a responder mejor.`;
    messages.appendChild(botMsg);

    // Scroll automático
    messages.scrollTop = messages.scrollHeight;

    // Limpiar input
    input.value = "";
  }

  // Click en botón
  sendBtn.addEventListener("click", sendMessage);

  // Enter en input
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
