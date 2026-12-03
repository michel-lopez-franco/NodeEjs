const socket = io();

const lista = document.getElementById("mensajes");
const formulario = document.getElementById("formulario");
const input = document.getElementById("mensaje");
const estado = document.getElementById("estado");
const vacio = document.getElementById("vacio");

// Mensajes que yo envié y estoy esperando que el servidor devuelva
const pendientes = [];

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const texto = input.value.trim();
    if (texto === "") return;

    pendientes.push(texto);
    socket.emit("mensaje", texto);
    input.value = "";
    input.focus();
});

socket.on("mensaje", (texto) => {
    const indice = pendientes.indexOf(texto);
    const propio = indice !== -1;
    if (propio) pendientes.splice(indice, 1);
    agregarMensaje(texto, propio);
});

function agregarMensaje(texto, propio) {
    if (vacio) vacio.remove();

    const burbuja = document.createElement("div");
    burbuja.className = "burbuja " + (propio ? "propio" : "ajeno");

    const contenido = document.createElement("span");
    contenido.textContent = texto;

    const hora = document.createElement("small");
    hora.textContent = new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });

    burbuja.appendChild(contenido);
    burbuja.appendChild(hora);
    lista.appendChild(burbuja);
    lista.scrollTop = lista.scrollHeight;
}

function ponerEstado(texto, clase) {
    estado.textContent = texto;
    estado.className = "estado " + clase;
}

socket.on("connect", () => ponerEstado("En línea", "en-linea"));
socket.on("disconnect", () => ponerEstado("Reconectando…", "desconectado"));
