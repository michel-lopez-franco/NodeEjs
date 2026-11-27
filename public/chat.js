const socket = io();

// Elementos del DOM
const message = document.getElementById('message');
const username = document.getElementById('username');
const btn = document.getElementById('send');
const output = document.getElementById('output');
const actions = document.getElementById('actions');

// Enviar con clic
btn.addEventListener('click', () => {
    enviarMensaje();
});

// Enviar con Enter o avisar que está escribiendo
message.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        enviarMensaje();
    } else {
        socket.emit('chat:escribiendo', username.value || 'Alguien');
    }
});

function enviarMensaje() {
    if (message.value.trim() === '') return;

    socket.emit('chat:mensaje', {
        usuario: username.value || 'Anónimo',
        mensaje: message.value
    });

    message.value = '';
}

// Mostrar mensajes recibidos
socket.on('chat:mensaje', (data) => {
    actions.innerHTML = '';
    output.innerHTML += `<p><strong>${data.usuario}:</strong> ${data.mensaje}</p>`;
    
    const chatWindow = document.getElementById('chat-window');
    chatWindow.scrollTop = chatWindow.scrollHeight;
});

// Mostrar aviso de "escribiendo..."
socket.on('chat:escribiendo', (usuario) => {
    actions.innerHTML = `<p><em>${usuario} está escribiendo...</em></p>`;
});