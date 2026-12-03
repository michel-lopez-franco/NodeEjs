# 5_Generador

Proyecto creado con el **generador de aplicaciones de Express** (`express-generator`). Incluye la estructura base de una aplicación web con rutas separadas, vistas **Jade** y archivos estáticos.

## Requisitos

- Node.js (LTS recomendado)
- npm

## Instalación y ejecución

```bash
cd 5_Generador
npm install
npm start
```

`npm start` ejecuta `node ./bin/www`. Abre en el navegador la dirección que muestre la consola (normalmente `http://localhost:3000`).

## Estructura

```
5_Generador/
├── app.js               # Configuración de la aplicación Express
├── bin/
│   └── www              # Punto de entrada: levanta el servidor HTTP
├── public/
│   └── stylesheets/
│       └── style.css    # Estilos
├── routes/
│   ├── index.js         # Ruta principal
│   └── users.js         # Ruta de usuarios
├── views/
│   ├── layout.jade      # Plantilla base
│   ├── index.jade       # Vista principal
│   └── error.jade       # Vista de error
└── package.json
```

## Dependencias

| Paquete | Uso |
| --- | --- |
| `express` | Servidor y enrutamiento |
| `jade` | Motor de plantillas para las vistas |
| `morgan` | Registro de peticiones HTTP en consola |
| `cookie-parser` | Lectura de cookies |
| `http-errors` | Creación de errores HTTP |
| `debug` | Mensajes de depuración |
