# Carpeta de Imágenes — ORIGEN NATIVA

Esta carpeta contiene todas las visuales editoriales del sitio, listas para que puedas reemplazarlas fácilmente por las fotografías reales de tus productos y casos de clientes.

## Mapa de archivos

| Archivo actual | Dónde se muestra | Proporción recomendada |
| --- | --- | --- |
| `hero-botanical.svg` | Portada principal (Hero) | `4:3` o `5:4` (ej. `1400 × 1120 px`) |
| `philosophy-ritual.svg` | Sección *Quiénes Somos* | `4:5` vertical (ej. `900 × 1125 px`) |
| `producto-serum.svg` | **Sérum Exfoliante de Origen Natural (30 ml)** | `4:5` vertical (ej. `900 × 1125 px`) |
| `producto-shampoo-vegetal.svg` | **Shampoo Vegetal** | `4:5` vertical (ej. `900 × 1125 px`) |
| `producto-shampoo-oasis.svg` | **Shampoo Oasis** | `4:5` vertical (ej. `900 × 1125 px`) |
| `testimonio-camila-antes.svg` y `testimonio-camila-despues.svg` | Comparativa *Antes / Después* — Camila Méndez | `4:3` horizontal (ej. `800 × 600 px`) |
| `testimonio-sofia-antes.svg` y `testimonio-sofia-despues.svg` | Comparativa *Antes / Después* — Sofía Villalba | `4:3` horizontal (ej. `800 × 600 px`) |
| `testimonio-valentina-antes.svg` y `testimonio-valentina-despues.svg` | Comparativa *Antes / Después* — Valentina Ríos | `4:3` horizontal (ej. `800 × 600 px`) |

## Cómo reemplazar las imágenes por tus fotos reales (`.jpg`, `.png` o `.webp`)

1. Guardá tu fotografía dentro de esta carpeta (`public/images/`), por ejemplo `producto-serum.jpg`.
2. Abrí el archivo `assets/js/config.js` y actualizá la extensión de ese archivo (o en `index.html` para la imagen de portada y filosofía).
3. Si en un testimonio preferís mostrar **una sola foto de resultado** en lugar de la comparativa *Antes / Después*, solo poné la misma ruta en `antes` y `despues` o configurá `modoUnico: true` en `assets/js/config.js`.
