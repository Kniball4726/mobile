# JustiMobile

Aplicacion PWA mobile-first para gestion comercial, punto de venta y tesoreria.
Incluye catalogos, clientes CRM, ventas, cajas, inventario, usuarios, facturacion AFIP,
dashboard BI y un panel multiempresa para usuarios MASTER.

![JustiMobile](./public/justi-login-logo.png)

## Funcionalidades

- **POS:** alta de ventas, descuentos, pagos combinados, vuelto, remitos y comprobantes.
- **Tesoreria:** apertura y cierre de cajas, arqueo, operaciones de caja y gastos.
- **CRM:** gestion de clientes y descuentos aplicables a ventas.
- **Productos e inventario:** catalogo, precios, stock, movimientos y kardex.
- **Usuarios y sucursales:** operadores, roles y control de acceso.
- **BI:** indicadores y reportes administrativos.
- **Facturacion:** datos fiscales y QR de AFIP RG 4291.
- **Recibos:** impresion y envio por WhatsApp.
- **Multiempresa:** branding, integraciones, seguridad, auditoria y cambio de empresa.
- **PWA/offline:** interfaz instalable, actualizacion automatica y cola de ventas offline.
- **Temas:** modo claro y oscuro.

## Roles

| Rol | Acceso principal |
| --- | --- |
| `CASHIER` | POS, clientes, ventas propias, cajas y tesoreria |
| `CRM` | Clientes y ventas relacionadas con la operacion comercial |
| `ADMIN` | Dashboard, productos, inventario, usuarios y auditoria operativa |
| `MASTER` | Control de empresas, integraciones, seguridad y auditoria global |

## Tecnologias

- React 18 y TypeScript
- Vite
- Tailwind CSS
- Lucide React
- IBM Plex Sans / IBM Plex Mono
- REST API con autenticacion Bearer
- IndexedDB y `localStorage`
- Service Worker PWA
- Node.js test runner mediante `esbuild`

## Requisitos

- Node.js 20.19+, 22.12+ o una version compatible con Vite 8
- npm
- Acceso a una API compatible con los endpoints de JustiMobile

## Instalacion

```bash
npm install
```

## Configuracion

La API se configura con `VITE_API_URL`.

```env
# Base del backend sin o con /api/v1
VITE_API_URL=https://justimobileapi.onrender.com
```

El proyecto normaliza la URL y agrega `/api/v1` cuando no esta presente. Tambien puede
copiarse el archivo de ejemplo:

```bash
cp .env.example .env
```

Si no se configura `VITE_API_URL`, el cliente usa el mismo origen del navegador y luego
el endpoint de Render como fallback.

## Desarrollo

Inicia el servidor de Vite en el puerto `5173`:

```bash
npm run dev
```

Abre `http://localhost:5173`.

## Scripts

```bash
npm run dev        # Servidor de desarrollo
npm run typecheck  # Verificacion de TypeScript sin emitir archivos
npm run test       # Tests unitarios del POS y funciones offline
npm run build      # Typecheck + compilacion de produccion
npm run preview    # Vista previa local de dist/
```

## Tests

La suite valida calculos del POS, pagos combinados, payload de ventas, descuentos,
IVA, QR AFIP, recibos de WhatsApp y sincronizacion incremental del catalogo:

```bash
npm test
```

## Compilacion

```bash
npm run build
```

El resultado se genera en `dist/`. Durante la compilacion, Vite sustituye la version
del Service Worker para invalidar correctamente el cache de PWA.

## PWA y funcionamiento offline

En produccion se registra `public/sw.js` para cachear el App Shell, navegacion y
assets generados por Vite.

Localmente se persisten:

- sesion y datos de autenticacion;
- tema;
- branding;
- catalogo;
- estado de cajas;
- cola de ventas offline;
- clientes disponibles sin conexion.

La cola offline se respalda en IndexedDB cuando los datos exceden el limite habitual
de `localStorage`. Las llamadas dinamicas a `/api/` no se sirven desde el cache del
Service Worker.

## Despliegue

El proyecto incluye `vercel.json` con una rewrite para que las rutas de la SPA sean
resueltas por `index.html`.

1. Crear o importar el repositorio en Vercel.
2. Configurar `VITE_API_URL` en las variables de entorno.
3. Usar `npm run build` como comando de compilacion.
4. Usar `dist` como directorio de salida.

Vercel puede detectar el proyecto Vite automaticamente. Un servidor propio puede
servir `dist/` siempre que todas las rutas no asociadas a archivos sean reescritas
a `index.html`.

## Estructura principal

```text
src/
  components/       Layout, navegacion, branding y componentes compartidos
  context/          Contexto de branding
  hooks/            Sesion, catalogo, red, tema y tesoreria
  modules/
    auth/           Inicio de sesion
    bi/             Dashboard BI
    crm/            Clientes
    home/           Inicio y dashboard
    inventory/      Inventario
    master/         Control multiempresa
    pos/            Punto de venta y ventas
    products/       Gestion de productos
    treasury/       Cajas y tesoreria
    users/          Usuarios y operadores
  services/
    api/            Cliente HTTP y endpoints
    offline/        Cola offline e IndexedDB
  utils/            Utilidades fiscales, QR, impresion y sincronizacion
public/
  sw.js             Service Worker PWA
  manifest.webmanifest
  icons y recursos estaticos
scripts/
  run-tests.mjs     Compila y ejecuta la suite de tests
```

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Ver [LICENSE](./LICENSE).
