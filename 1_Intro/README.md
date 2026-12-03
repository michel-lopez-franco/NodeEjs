# 1_Intro

Introducción a **Node.js**: primer script, primer servidor HTTP con el módulo integrado `http` y primer ejemplo con Express.

## Requisitos

- Node.js (LTS recomendado)

## Archivos

| Archivo | Descripción |
| --- | --- |
| `0_Saludo.js` | Primer script de Node.js (saludo). |
| `1_Servidor.js` | Servidor HTTP con el módulo `http`: responde con texto plano en el puerto 3000. |
| `1_1_Servidor.js` | Variante del servidor HTTP. |
| `2_Express.js` | Primer ejemplo con Express. |

## Cómo ejecutarlos

Desde la raíz del repositorio:

```bash
node 1_Intro/0_Saludo.js
node 1_Intro/1_Servidor.js
```

Con el servidor en marcha, abre `http://localhost:3000` en el navegador. Para detenerlo, presiona `Ctrl + C` en la terminal.

Para `2_Express.js` hay que instalar Express primero:

```bash
cd 1_Intro
npm install express
node 2_Express.js
```

## Ejemplo: servidor con el módulo http

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.write('Hola, este es tu servidor en Node.js!');
  res.end();
});

server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
```
