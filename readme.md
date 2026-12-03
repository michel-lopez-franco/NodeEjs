# NodeEjs

Repositorio de aprendizaje de **Node.js**: desde los fundamentos de JavaScript y el uso de módulos, hasta servidores con **Express**, enrutamiento, plantillas (**EJS** y **Jade**), autenticación y una aplicación de chat en tiempo real.

Cada carpeta es un proyecto o práctica independiente, ordenada por número según el avance del curso, y la mayoría incluye su propio README con instrucciones.

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- npm (incluido con Node.js)
- Git

Para comprobar las versiones instaladas:

```bash
node --version
npm --version
```

## Estructura del repositorio

| Carpeta | Contenido |
| --- | --- |
| `0_Saludo.js` | Primer script de Node.js (saludo). |
| `0_Tools/` | Ejercicios guiados: fundamentos de JS, CLI de Node, módulos (CommonJS y ESM), `fs` síncrono/asíncrono, `async/await` y `fetch`. Cada tema incluye ejemplo, ejercicio, starter y solución. |
| `1_Intro/` | Introducción: saludo, primer servidor HTTP y primer ejemplo con Express. |
| `2_Express/` | Primera aplicación con Express. |
| `3_HTML_Express/` | Servidor Express que sirve archivos estáticos (HTML, CSS y JS) desde `public/`. |
| `4_BasicRouting/` | Enrutamiento básico con Express. |
| `5_Generador/` | Proyecto creado con el generador de Express (vistas Jade, rutas `index` y `users`). |
| `6_Routing/` | Enrutamiento con Express. |
| `8_auth/` | Autenticación con sesiones: formulario de login con vistas EJS. |
| `chat-node/` | Chat en tiempo real con Express y Socket.IO. |

## Cómo ejecutar un proyecto

1. Clona el repositorio y entra a la carpeta:

   ```bash
   git clone https://github.com/luistunas7874-droid/NodeEjs.git
   cd NodeEjs
   ```

2. Entra al proyecto que quieras probar e instala sus dependencias:

   ```bash
   cd 2_Express
   npm install
   ```

3. Inicia la aplicación con el archivo principal de cada proyecto:

   | Proyecto | Comando |
   | --- | --- |
   | `2_Express` | `node 2_Express.js` |
   | `3_HTML_Express` | `node 3_Server.js` |
   | `4_BasicRouting` | `node index.js` |
   | `5_Generador` | `npm start` |
   | `6_Routing` | `node app.js` |
   | `8_auth` | `node index.js` |
   | `chat-node` | `npm start` |

4. Abre el navegador en la dirección que muestre la consola (normalmente `http://localhost:3000`).

Los ejercicios de `0_Tools/` y los scripts de `1_Intro/` se ejecutan directamente con `node archivo.js`.

## Tecnologías

- Node.js
- Express
- Socket.IO
- EJS y Jade (motores de plantillas)
- HTML, CSS y JavaScript

## Autor

**Luis Tunas** — [@luistunas7874-droid](https://github.com/luistunas7874-droid)

Basado en el repositorio original de [michel-lopez-franco/NodeEjs](https://github.com/michel-lopez-franco/NodeEjs).
