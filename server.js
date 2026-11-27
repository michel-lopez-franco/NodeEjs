const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Escuchar conexiones de clientes
io.on('connection', (socket) => {
    console.log(`Nuevo usuario conectado: ${socket.id}`);

    // Recibir mensaje y reenviarlo a todos los conectados
    socket.on('chat:mensaje', (data) => {
        io.sockets.emit('chat:mensaje', data);
    });

    // Notificar a los demás cuando alguien está escribiendo
    socket.on('chat:escribiendo', (usuario) => {
        socket.broadcast.emit('chat:escribiendo', usuario);
    });

    // Detectar desconexión
    socket.on('disconnect', () => {
        console.log(`Usuario desconectado: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});