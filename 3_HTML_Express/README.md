# 3_HTML_Express

Servidor **Express** que sirve una página web estática (HTML, CSS y JavaScript) desde la carpeta `public/`.

## Requisitos

- Node.js (LTS recomendado)
- npm

## Cómo se creó el proyecto

```bash
npm init -y
npm install express
```

## Instalación y ejecución

```bash
cd 3_HTML_Express
npm install
node 3_Server.js
```

Abre en el navegador la dirección que muestre la consola (normalmente `http://localhost:3000`) para ver la página.

## Estructura

```
3_HTML_Express/
├── 3_Server.js      # Servidor Express
├── package.json
├── package-lock.json
├── readme.txt       # Notas de instalación
└── public/
    ├── index.html   # Página principal
    ├── main.js      # Lógica del cliente
    └── styles.css   # Estilos
```

## Dependencias

| Paquete | Uso |
| --- | --- |
| `express` | Servidor y archivos estáticos |
