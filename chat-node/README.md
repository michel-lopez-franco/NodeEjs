# chat-node

## Vista previa

Chat en tiempo real con varios clientes conectados al mismo tiempo.

![Conversación entre clientes](assets/conversacion.png)

![Conversación en tiempo real](assets/conversacion-2.png)

Chat en tiempo real construido con **Node.js**, **Express** y **Socket.IO**. El servidor atiende el cliente web (carpeta `public/`) y comunica a los usuarios mediante WebSockets.

## Requisitos

- Node.js 24.x (definido en `engines` del `package.json`)
- npm

## Instalación y ejecución

```bash
cd chat-node
npm install
npm start
```

`npm start` ejecuta `node server.js`. Después abre en el navegador la dirección que indique la consola (normalmente `http://localhost:3000`). Para probar el chat, abre la página en dos pestañas o ventanas distintas.

## Estructura

```
chat-node/
├── server.js        # Servidor Express + Socket.IO
├── package.json
└── public/
    ├── index.html   # Interfaz del chat
    ├── script.js    # Lógica del cliente (Socket.IO)
    └── style.css    # Estilos
```

## Dependencias

| Paquete | Uso |
| --- | --- |
| `express` | Servidor HTTP y archivos estáticos |
| `socket.io` | Comunicación en tiempo real |

## Despliegue

El `package.json` fija la versión de Node en `engines`, lo que permite desplegar la aplicación en plataformas como Heroku.
