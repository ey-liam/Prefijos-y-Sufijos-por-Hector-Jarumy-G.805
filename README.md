# Prefijos y sufijos étimos

Sitio web estático para aprender **prefijos y sufijos de origen latino**: crea tus
propias tarjetas, personaliza el diseño y practica con actividades interactivas
(**Memorama**, **Flashcards** y **Quiz rápido**).

Publicado con **GitHub Pages**.

## 🌐 Ver en línea

Una vez activado Pages, el sitio queda en:

```
https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/
```

## 📁 Estructura

```
.
├── index.html              # Página principal (autocontenida, carga assets externos)
├── 404.html                # Página de error personalizada para GitHub Pages
├── .nojekyll               # Omite el procesamiento de Jekyll en GitHub Pages
├── README.md
└── assets/
    ├── css/
    │   ├── site.css        # Estilos base del proyecto
    │   ├── tailwind.css    # Tailwind generado (sin CDN, ya no se usa cdn.tailwindcss.com)
    │   └── enhance.css     # Responsividad, accesibilidad, animaciones, mejor distribución
    └── js/
        ├── app.js          # Lógica principal (tarjetas, editor, audio, actividades, exportar)
        └── enhance.js      # Mejoras progresivas: scroll-reveal, ripple, progreso, volver arriba, estabilidad
```

## ✨ Características

- **Diseño responsivo** para móvil y escritorio (menú adaptable, áreas táctiles ≥44px, safe-area).
- **Animaciones** sutiles: entrada de página, *scroll-reveal*, hover/active, volteo 3D de tarjetas, ripple, barra de progreso, botón *volver arriba*.
- **Accesibilidad**: foco visible, navegación por teclado, `role="button"`, `aria-*`, `prefers-reduced-motion`.
- **Estabilidad**: sin CDN de Tailwind (CSS generado embebido), `defer`, manejo de errores y promesas, `max-width`, anti-desborde horizontal.
- **Aprendizaje**: editor de fichas, persistencia local, audio ambiental (Web Audio), música, Memorama, Flashcards, Quiz.
- **Descargar resultados**: exporta tus tarjetas y progreso en **CSV** (no HTML).

## 🚀 Uso local

No requiere build. Cualquier servidor estático sirve:

```bash
# Python
python -m http.server 8000
# o Node
npx serve .
```

Abre `http://localhost:8000`. Todo se guarda en `localStorage`.

## 📦 Publicar en GitHub Pages

1. Sube este contenido a un repositorio en tu cuenta.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Guarda; GitHub publicará el sitio.

El archivo `.nojekyll` evita que Jekyll procese los archivos.

## 🔧 Origen

Basado en el archivo `inter.html`, reorganizado, corregido (codificación, `DOCTYPE`
duplicado, caracteres de control), optimizado y ampliado.
