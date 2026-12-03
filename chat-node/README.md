# chat-node

Chat en tiempo real construido con **Node.js**, **Express** y **Socket.IO**. El servidor atiende el cliente web (carpeta `public/`) y comunica a los usuarios mediante WebSockets, de modo que varios clientes conectados al mismo tiempo ven los mensajes al instante.

## Proyecto en línea

[https://nodeejs-3gmr.onrender.com](https://nodeejs-3gmr.onrender.com)

> Está en el plan gratuito de Render, que se duerme tras 15 minutos sin uso. La primera carga puede tardar cerca de un minuto.

![Chat en línea en Render](assets/render-en-linea.png)

## Vista previa

### Versión final

![Final: conversación entre clientes](assets/final-1.png)

![Final: conversación en tiempo real](assets/final-2.png)

### Versión inicial (beta)

![Beta: conversación entre clientes](assets/beta-1.png)

![Beta: conversación en tiempo real](assets/beta-2.png)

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
├── assets/          # Capturas del README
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

## Despliegue en Render

La aplicación está desplegada como **Web Service** de Node.js en [Render](https://render.com), conectado a este repositorio de GitHub. Cada `git push` a la rama configurada redespliega el servicio automáticamente.

| Ajuste | Valor |
| --- | --- |
| Rama | `entrega-chat` |
| Root Directory | `chat-node` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

El servidor toma el puerto de la variable de entorno `PORT` que Render asigna, y el `package.json` fija la versión de Node en `engines`.

