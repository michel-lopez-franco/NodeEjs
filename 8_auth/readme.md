# 8_auth

Ejemplo de **autenticación con sesiones** en Express: formulario de login con vistas **EJS**, sesiones de usuario y contraseñas protegidas con hash.

## Requisitos

- Node.js (LTS recomendado)
- npm

## Instalación y ejecución

```bash
cd 8_auth
npm install
node index.js
```

Abre en el navegador la dirección que muestre la consola (normalmente `http://localhost:3000`) y accede a la página de login.

## Estructura

```
8_auth/
├── index.js         # Servidor, sesiones y rutas
├── package.json
└── views/
    ├── head.ejs     # Encabezado compartido
    ├── foot.ejs     # Pie compartido
    └── login.ejs    # Formulario de inicio de sesión
```

## Dependencias

| Paquete | Uso |
| --- | --- |
| `express` | Servidor y enrutamiento |
| `ejs` | Motor de plantillas para las vistas |
| `express-session` | Manejo de sesiones de usuario |
| `pbkdf2-password` | Generación y verificación de hash de contraseñas |
