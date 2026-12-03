# 4_BasicRouting

Ejemplo de **enrutamiento básico con Express**: definición de rutas y respuestas a distintas peticiones HTTP.

## Requisitos

- Node.js (LTS recomendado)
- npm

## Instalación y ejecución

```bash
cd 4_BasicRouting
npm install
node index.js
```

Abre en el navegador la dirección que muestre la consola (normalmente `http://localhost:3000`).

Para que el servidor se reinicie solo al guardar cambios, usa `nodemon` (incluido como dependencia de desarrollo):

```bash
npx nodemon index.js
```

## Estructura

```
4_BasicRouting/
├── index.js         # Servidor y definición de rutas
├── package.json
└── package-lock.json
```

## Dependencias

| Paquete | Uso |
| --- | --- |
| `express` | Servidor y enrutamiento |
| `nodemon` (dev) | Reinicio automático durante el desarrollo |
