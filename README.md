# Vestidor (nombre provisional)

Prototipo de una tienda de ropa para hombres, mujeres, niñas y niños. Un asesor arma outfits solo con ropa de la tienda, según medidas, estilo y presupuesto. El cliente pide envío o reserva con un código QR para probarse todo en el local.

Prendas, precios, existencias, clientes y lockers son de ejemplo. No cobra ni envía nada.

## Abrirlo

Necesitas [Node.js](https://nodejs.org) 20 o más reciente.

```bash
npm install
npm start
```

Abre http://localhost:8080. Clienta de ejemplo: cédula `9-9999-9999`.

### Qué cambia al abrirlo en tu computadora

La versión publicada en Claude recibe de esa plataforma (`window.claude`) la base de datos, los archivos y el acceso a Claude. En tu computadora eso no existe, así que:

- el asesor responde en "Modo básico", con reglas simples;
- las cuentas y reservas se guardan solo en ese navegador;
- no se aceptan fotos, porque nadie puede revisarlas antes de guardarlas.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html`, `estilo.css` | Estructura y diseño |
| `catalogo.js` | Prendas, precios, tallas, existencias y cálculo de talla |
| `dibujo.js` | Dibujo de la ropa y los avatares |
| `datos.js` | Cuentas, compras, reservas, descuentos, recomendaciones y lo que se le cuenta al asesor |
| `fotos.js` | Revisión y guardado de fotos de inspiración |
| `asesor.js` | Instrucciones para Claude, validación de sus respuestas y motor básico |
| `cuenta.js` | Entrada con cédula, cuenta, "Para ti" y términos |
| `app.js` | Pantallas y acciones |

Son scripts normales, sin compilación. El orden de carga en `index.html` importa.

## Pruebas

```bash
npx playwright install chromium
npm test
```

Recorren la página en un navegador, con respuestas de Claude simuladas. Capturas y registros quedan en `pruebas/salida/`.

## Reglas del negocio

- El asesor habla solo de ropa y de la tienda.
- Una reserva permite un solo cambio de fecha y hora.
- Al iniciar sesión, el chat, los looks y la inspiración empiezan vacíos; el historial se conserva.
- Se aceptan los términos para usar el asesor y en cada reserva o envío.
- Las fotos se revisan antes de guardarse.
- Propuesta sin confirmar: descuento de 5, 8 y 10 % a 1, 2 y 3 años, y 10 % por apellido de la semana. No se suman.

## Antes de usarlo como tienda real

- Precios, descuentos, existencias y reservas se calculan en el navegador: deben pasar a un servidor.
- La cédula sola no protege una cuenta: falta confirmar con un código y dar permisos al personal.
- Faltan inventario compartido, pagos, lector de QR y copias de seguridad.
- Los términos son un borrador y debe revisarlos un abogado.
- Las fotos necesitan detección de material de abuso infantil y un protocolo de denuncia.
