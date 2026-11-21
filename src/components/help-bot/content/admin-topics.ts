import { HelpTopic } from './help-topic.types';

export const ADMIN_HELP_TOPICS: HelpTopic[] = [
  {
    id: 'admin-bi-dashboard',
    roles: ['ADMIN', 'MASTER'],
    category: 'Inteligencia de Negocios (BI)',
    question: '¿Cómo utilizar el Dashboard de Inteligencia de Negocios (BI)?',
    summary:
      'Consola gerencial para analizar ventas, tendencias temporales, mix de pagos y productividad.',
    steps: [
      'Al iniciar sesión como Administrador, accederá directamente al Dashboard BI (o haga clic en "Dashboard BI" en la barra superior).',
      'Utilice los filtros temporales: "Hoy", "7 Días", "30 Días" o "Histórico".',
      'Utilice el selector de sucursal para comparar "Todas las Sucursales", "LOCALES" o "CARRERAS".',
      'Revise los KPIs ejecutivos: Facturación Neta, Ticket Promedio (AOV), Flujo Operativo Neto y Adopción CRM.',
      'Examine el Gráfico de Tendencia Diaria con barras de colores por sucursal (Azul LOCALES vs Púrpura CARRERAS).',
      'Consulte el Mix de Cobranza (Efectivo, QR Mercado Pago, Tarjetas, Sport Club) y el Ranking de Suplementos Más Vendidos.',
      'Presione "Exportar Excel" en la esquina superior para descargar el reporte ejecutivo en CSV.',
    ],
    targetScreen: 'BIENVENIDO',
    actionButtonText: 'Ir al Dashboard BI',
  },
  {
    id: 'admin-force-close-box',
    roles: ['ADMIN', 'MASTER'],
    category: 'Supervisión de Cajas',
    question: '¿Cómo cerrar administrativamente la caja de un vendedor que olvidó hacerlo?',
    summary:
      'El Administrador tiene facultad para arquear y cerrar cajas abiertas de cualquier operador de forma remota.',
    steps: [
      'En el Dashboard BI, cambie a la pestaña "Cajas Activas & Egresos" (o diríjase a Tesorería ➔ Cajas).',
      'Localice la tarjeta del cajero en turno que requiere cierre.',
      'Haga clic en el botón azul "Cerrar Caja".',
      'Confirme la operación en el diálogo de seguridad.',
      'El sistema congela el turno de la caja en estado CERRADA y reinicia el contador de ventas del cajero.',
    ],
    targetScreen: 'APERTURA_CAJA',
    targetTab: 'CAJAS',
    actionButtonText: 'Ir a Auditoría de Cajas',
  },
  {
    id: 'admin-catalog-prices',
    roles: ['ADMIN', 'MASTER'],
    category: 'Catálogo y Precios',
    question: '¿Cómo modificar precios de venta o dar de alta nuevos productos?',
    summary:
      'El Administrador gestiona el catálogo oficial y la lista de precios de la empresa.',
    steps: [
      'Haga clic en "Productos" en la barra superior o en el botón "Catálogo y Precios" del panel.',
      'Para modificar un precio: busque el artículo por Nombre o SKU, presione el botón azul "Precio", tipee el nuevo valor en pesos ($) y presione "Guardar Precio". El cambio impacta inmediatamente en el POS.',
      'Para nuevo producto: presione "+ Nuevo Producto", complete nombre, SKU, código de barras (EAN), precio, costo y stock mínimo, y presione "Guardar Producto".',
      'Para desactivar un artículo descontinuado: presione el botón de encendido (Power) en la fila correspondiente.',
    ],
    targetScreen: 'PRODUCTOS',
    actionButtonText: 'Ir a Catálogo de Productos',
  },
  {
    id: 'admin-assign-branch',
    roles: ['ADMIN', 'MASTER'],
    category: 'Operadores y Personal',
    question: '¿Cómo asignar o cambiar la sucursal de un cajero o usuario CRM?',
    summary:
      'Los cajeros y CRM tienen su sucursal bloqueada; solo el Administrador puede reasignarla.',
    steps: [
      'Haga clic en "Operadores" en la barra superior.',
      'Localice al usuario en la tabla de operadores.',
      'En la columna "Sucursal Asignada", abra el menú desplegable y seleccione "LOCALES" o "CARRERAS".',
      'El cambio se persiste en tiempo real en MongoDB Atlas.',
    ],
    targetScreen: 'USUARIOS',
    actionButtonText: 'Ir a Gestión de Operadores',
  },
  {
    id: 'admin-sales-audit',
    roles: ['ADMIN', 'MASTER'],
    category: 'Auditoría Comercial',
    question: '¿Cómo auditar las ventas por vendedor y exportar a Excel?',
    summary:
      'Permite conciliar tickets, productos despachados y descuentos aplicados por cada cajero.',
    steps: [
      'Diríjase a "Ventas-Cobros" ➔ "Ventas por Usuario".',
      'Filtre por vendedor específico o audite todos los cajeros.',
      'Utilice el buscador para localizar comprobantes específicos por folio o cliente.',
      'Presione "Exportar a Excel" para descargar el archivo CSV conciliatorio.',
    ],
    targetScreen: 'VENTAS_USUARIOS',
    actionButtonText: 'Ir a Ventas por Usuario',
  },
];
