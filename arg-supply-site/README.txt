ARGENTUM Supply Logística Médica — Sitio estático
=================================================

Estructura lista para subir a cualquier hosting estático (GitHub Pages, Vercel, Nginx).

Páginas
-------
- index.html: portada + destacados
- products.html: catálogo con búsqueda, filtros y orden
- combos.html: combos prearmados para clínicas
- contact.html: formulario y enlaces directos

Personalización rápida
----------------------
1) Editar el objeto `window.SITE_CONFIG` en cada HTML o centralizarlo en main.js:
   - phone: WhatsApp en formato internacional (e.g. +541134779778)
   - email: correo de ventas (e.g. ventas@argentumsupply.com.ar)
   - brand: nombre de la marca (e.g. ARGENTUM Supply Logística Médica)

2) Catálogo y combos: `assets/js/data.js`.
   - Agregá/quitá productos. Campos: id, sku, name, category, unit, image, tags, featured
   - Las imágenes están en `assets/img/`. Reemplazá `placeholder.svg` por fotos reales.

3) Estilos: `assets/css/style.css`.
   - Paleta, efectos hover, splash.

Cómo funciona la compra
-----------------------
No hay carrito. Cada botón “Consultar” arma un mensaje y abre WhatsApp o email con el detalle
(Producto/Combo, SKU, unidad). Luego acordás precio, stock y envío con el cliente.

Deploy rápido
-------------
- Cualquier hosting estático sirve. En Nginx, apuntar el root a esta carpeta.
- En GitHub Pages, subí el contenido del zip al branch `gh-pages`.

Créditos
--------
Hecho con Bootstrap 5, Bootstrap Icons. Listo para ampliarlo con backends o pasarela de pagos en el futuro.
