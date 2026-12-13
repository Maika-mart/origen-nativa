# ORIGEN NATIVA — Sitio Web Editorial

Sitio web moderno, responsivo y de estética botánica editorial para **ORIGEN NATIVA** (*cosmética botánica 100% natural, vegana, cruelty free y elaborada a mano de forma consciente*).

## Estructura del proyecto

```text
origen-nativa/
├── index.html                  # Página principal lista para abrir o publicar
├── README.md                   # Esta guía
├── assets/
│   ├── css/
│   │   └── styles.css          # Sistema de diseño editorial, paleta y responsividad
│   └── js/
│       ├── config.js           # Archivo único para editar WhatsApp, Instagram y rutas de fotos
│       └── main.js             # Interactividad (filtros, modal de fichas, comparador Antes/Después)
└── public/
    └── images/                 # Carpeta ordenada para reemplazar visuales por fotos reales
        ├── README.md           # Guía detallada de proporciones y reemplazo de imágenes
        ├── hero-botanical.svg
        ├── philosophy-ritual.svg
        ├── producto-serum.svg
        ├── producto-shampoo-vegetal.svg
        ├── producto-shampoo-oasis.svg
        ├── testimonio-camila-antes.svg
        ├── testimonio-camila-despues.svg
        ├── testimonio-sofia-antes.svg
        ├── testimonio-sofia-despues.svg
        ├── testimonio-valentina-antes.svg
        └── testimonio-valentina-despues.svg
```

## Cómo verlo en tu navegador

No requiere compilación ni dependencias pesadas:

- **Opción 1 (directa):** Hacé doble clic en `index.html` para abrirlo en Chrome, Firefox o Edge.
- **Opción 2 (servidor local):**
  ```bash
  cd /home/estudiante/Escritorio/origen-nativa
  python3 -m http.server 8000
  ```
  Luego abrí `http://localhost:8000`.

## Cómo personalizar tus enlaces reales y fotos

1. **WhatsApp e Instagram:** Abrí `assets/js/config.js` y reemplazá `whatsappNumero`, `whatsappDisplay`, `instagramUrl` e `instagramUsuario`. Todos los botones del sitio (catálogo, modal de ficha técnica, footer y botón flotante) se actualizan automáticamente.
2. **Fotos reales de productos y clientes:** Colocá tus imágenes (`.jpg`, `.png` o `.webp`) dentro de `public/images/` y actualizá sus rutas en `assets/js/config.js` (y en `index.html` para la portada y la sección *Quiénes Somos*).

## Cómo publicar en GitHub Pages

1. Creá un repositorio nuevo en GitHub (por ejemplo `origen-nativa`).
2. Subí todos los archivos de esta carpeta a la rama `main`.
3. En GitHub, entrá a **Settings → Pages → Source**, elegí la rama `main` y la carpeta `/ (root)`, y guardá. En unos minutos tu sitio estará en línea.
