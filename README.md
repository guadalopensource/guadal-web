# Guadal Open Source — Web

Sitio web estático de la asociación Guadal Open Source, enfocado en la exploración del origen del universo a través de datos abiertos de la misión Euclid DR1 (ESA): materia oscura, energía oscura y agujeros negros.

## Estructura del proyecto

```
guadal-web/
├── index.html                  # Página principal
├── articulos/                  # Publicaciones y artículos
│   ├── euclid-dr1-overview.html    # arXiv:2611.16510 (Aussel et al.)
│   └── euclid-dr1-surveys.html     # arXiv:2611.17040 (Tereno et al.)
├── assets/
│   ├── css/
│   │   └── styles.css          # Estilos globales + tema cósmico
│   ├── js/
│   │   └── main.js             # Animaciones (estrellas, reveal, navbar)
│   └── img/
│       └── favicon.svg         # Icono del sitio (agujero negro)
├── .gitignore
└── README.md
```

## Convenciones

- **HTML**: páginas estáticas con rutas relativas. Las páginas en `articulos/` usan `../` para referenciar `assets/`.
- **CSS**: variables CSS en `:root`, metodología BEM para clases, diseño mobile-first con breakpoints en 900px y 600px.
- **JS**: vanilla, sin dependencias. Un único archivo `main.js` con módulos comentados por responsabilidad.
- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/) — `tipo(alcance): descripción`.

## Desarrollo local

```bash
# Opción 1: Live Server (VS Code) — clic derecho en index.html → "Open with Live Server"
# Opción 2: servidor estático
python3 -m http.server 8000
# Abrir http://localhost:8000
```

## Despliegue

GitHub Pages: Settings → Pages → Source: rama `dev` (o `main`), carpeta raíz `/`.

## Licencias

- Código: MIT
- Datos y contenido: CC BY 4.0
