# El Tazón: sitio web para una cafetería

Sitio web de El Tazón, una cafetería de Córdoba, Argentina. Permite ver el menú por categorías, armar un pedido y enviarlo por WhatsApp.

**Sitio publicado:** [eltazon.net](https://eltazon.net/)

## Funcionalidades

- Menú dividido en seis categorías: combos, cafés, dulces, salados, almuerzo y bebidas.
- Carrito de compras compartido entre todas las páginas, con subtotales y total.
- El pedido se guarda en el navegador con `localStorage`, así no se pierde al cambiar de página.
- Envío del pedido por WhatsApp, con el detalle de productos, cantidades y total ya escrito.
- Productos con variantes, como tamaño, gusto o tipo de pan.
- Diseño adaptado a computadora, tablet y celular.
- Carrusel de fotos y animaciones al hacer scroll.

## Tecnologías

- HTML
- CSS (Grid y media queries)
- JavaScript, sin frameworks
- Google Fonts y Font Awesome

## Cómo verlo en tu computadora

No hace falta instalar nada:

```bash
git clone https://github.com/diegotomas7223-hub/el-tazon-cafeteria.git
```

Después abrí `index.html` en el navegador.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página principal |
| `combos.html`, `cafes.html`, `dulces.html`, `salados.html`, `almuerzo.html`, `bebidas.html` | Páginas del menú |
| `style.css` | Estilos de todo el sitio |
| `carrito.js` | Carrito, productos con variantes y envío del pedido por WhatsApp |
| `script.js` | Animaciones y carrusel |

## Autor

Diego Tomas Silva · [diegotomas7223@gmail.com](mailto:diegotomas7223@gmail.com) · [GitHub](https://github.com/diegotomas7223-hub)
