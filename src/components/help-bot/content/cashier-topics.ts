import { HelpTopic } from './help-topic.types';

export const CASHIER_HELP_TOPICS: HelpTopic[] = [
  {
    id: 'cashier-open-register',
    roles: ['CASHIER', 'MASTER'],
    category: 'Turno y Tesorería',
    question: '¿Cómo abrir mi caja para comenzar el turno de venta?',
    summary:
      'Para comenzar a cobrar en mostrador, el cajero debe declarar su saldo inicial de efectivo en caja.',
    steps: [
      'Diríjase a "Tesorería" en el menú o barra de navegación.',
      'Haga clic en la pestaña "Abrir Caja".',
      'Verifique que el Tipo de Caja sea "Ventas Sucursal" y que figure su sucursal de trabajo.',
      'Ingrese en el campo "Saldo Inicial en Efectivo ($)" el importe exacto de billetes para cambio en el cajón (ej. $15.000).',
      'Opcionalmente ingrese una observación del turno (ej. "Apertura turno mañana").',
      'Presione "Abrir Caja". La barra superior mostrará el indicador en verde confirmando que la caja está abierta y lista para facturar.',
    ],
    tips: [
      'No intente abrir dos cajas de ventas simultáneas; el sistema protege su usuario impidiendo duplicidades.',
    ],
    targetScreen: 'APERTURA_CAJA',
    targetTab: 'ABRIR_CAJA',
    actionButtonText: 'Ir a Abrir Caja',
  },
  {
    id: 'cashier-mp-qr',
    roles: ['CASHIER', 'MASTER'],
    category: 'Ventas y Cobros',
    question: '¿Cómo cobrar con código QR dinámico de Mercado Pago?',
    summary:
      'El sistema genera un código QR interoperable con el monto exacto de la venta y verificación automática en 3.5 segundos.',
    steps: [
      'En la pantalla "Nueva Venta", agregue los suplementos al carrito escaneando códigos de barra o buscando por SKU.',
      'En la sección "Forma de Pago", seleccione "QR mercado pago".',
      'Presione el botón "Guardar / Cobrar Venta".',
      'Se desplegará automáticamente el Modal de Cobro QR con el monto total en pesos y el código generado.',
      'Muestre la pantalla al cliente para que escanee con Mercado Pago, MODO, Cuenta DNI, BNA+ o cualquier billetera bancaria.',
      'El sistema sondea el estado cada 3.5 segundos. Al acreditarse, la pantalla se ilumina en verde con el aviso "¡Pago Acreditado!" y guarda el ticket automáticamente.',
      'Opción de respaldo: Si la red celular del cliente demora en responder pero mostró su comprobante en el teléfono, presione "Confirmar pago en mostrador".',
    ],
    tips: [
      'El cliente no necesita tipear el monto en su app; el QR ya codifica el total exacto a pagar.',
    ],
    targetScreen: 'NUEVA_VENTA',
    actionButtonText: 'Ir a Nueva Venta',
  },
  {
    id: 'cashier-offline-mode',
    roles: ['CASHIER', 'MASTER'],
    category: 'Contingencia y Red',
    question: '¿Qué hacer si se corta internet en el local? (Modo Offline Parcial)',
    summary:
      'JustiMobile cuenta con modo offline local-first para que las ventas no se detengan ante cortes de Wi-Fi o red 4G.',
    steps: [
      'Si se corta la conexión, la barra superior cambiará automáticamente a estado ámbar "OFFLINE".',
      'El catálogo de suplementos continúa accesible desde la memoria local del dispositivo.',
      'Agregue productos al carrito y cobre en Efectivo normalmente.',
      'Al presionar "Cobrar Venta", el sistema emite un comprobante provisional con formato OFF-YYYYMMDD-[HEX6].',
      'El importe cobrado actualiza el saldo de su turno para que el arqueo físico no pierda dinero.',
      'En cuanto vuelva la señal de internet, JustiMobile sincroniza las ventas en segundo plano con MongoDB Atlas de forma segura e idempotente.',
      'También puede pulsar el botón "Sincronizar ahora" en la barra superior para forzar el envío.',
    ],
    tips: [
      'Los cobros con QR dinámico requieren internet; si no hay red, cobre en efectivo mientras dure la contingencia.',
    ],
  },
  {
    id: 'cashier-crm-discount',
    roles: ['CASHIER', 'MASTER'],
    category: 'Ventas y Clientes',
    question: '¿Cómo aplicar un descuento CRM a un cliente registrado?',
    summary:
      'Los clientes fidelizados por el área de CRM pueden acceder a descuentos de un solo uso.',
    steps: [
      'En la vista "Nueva Venta", localice el campo de búsqueda de cliente.',
      'Escriba el nombre o correo del cliente y selecciónelo de la lista sugerida.',
      'Si el cliente tiene un beneficio asignado, aparecerá el cartel verde "XX% ACTIVO (1 solo uso)".',
      'Asegúrese de mantener tildada la casilla "Aplicar descuento CRM".',
      'El sistema descontará automáticamente el porcentaje del total a cobrar y lo marcará como consumido al guardar la venta.',
    ],
    tips: [
      'Si el cliente ya utilizó su descuento previamente, figurará como "Consumido". El área de CRM puede renovárselo cuando corresponda.',
    ],
    targetScreen: 'NUEVA_VENTA',
    actionButtonText: 'Ir a Nueva Venta',
  },
  {
    id: 'cashier-counter-expense',
    roles: ['CASHIER', 'MASTER'],
    category: 'Turno y Tesorería',
    question: '¿Cómo registrar un gasto menor de mostrador (cadetería, flete, insumos)?',
    summary:
      'Los pagos en efectivo realizados durante el turno deben declararse para que el arqueo de caja cuadre a la perfección.',
    steps: [
      'Diríjase a "Tesorería" ➔ pestaña "Nuevo Gasto".',
      'Ingrese el Importe exacto pagado en billetes.',
      'Seleccione la categoría correspondiente (Insumos y Limpieza, Logística / Flete, Gastos Varios).',
      'Escriba un detalle explicativo claro (ej. "Pago moto envío repuesto Pasteur").',
      'Presione "Guardar Gasto". El importe se restará del saldo de efectivo de su caja abierta.',
    ],
    targetScreen: 'APERTURA_CAJA',
    targetTab: 'NUEVO_GASTO',
    actionButtonText: 'Ir a Nuevo Gasto',
  },
  {
    id: 'cashier-close-register',
    roles: ['CASHIER', 'MASTER'],
    category: 'Turno y Tesorería',
    question: '¿Cómo realizar el arqueo y cierre de caja al finalizar la jornada?',
    summary:
      'Al terminar el turno de trabajo, el cajero debe conciliar el efectivo físico y cerrar su caja contable.',
    steps: [
      'Vaya a "Tesorería" ➔ pestaña "Cajas (Consulta)".',
      'Localice su caja con estado "ABIERTA" y presione el botón azul "Arqueo / Cerrar".',
      'El modal le mostrará el desglose de lo cobrado: Efectivo, Tarjetas, QR Mercado Pago, QR Sport Club y Canjes.',
      'El sistema calcula el Efectivo Teórico Esperado (Saldo Inicial + Ventas Efectivo - Gastos).',
      'Cuente los billetes y monedas que tiene físicamente en el cajón e ingrese el total en "Efectivo Físico Contado en Cajón ($)".',
      'Verifique la diferencia en vivo: Caja Cuadrada ($0.00), Sobrante (+) o Faltante (-).',
      'Ingrese notas aclaratorias si hubo diferencias y presione "Confirmar Cierre de Caja".',
      'Su turno quedará cerrado y su contador de ventas se reiniciará a $0.00 para la próxima jornada.',
    ],
    targetScreen: 'APERTURA_CAJA',
    targetTab: 'CAJAS',
    actionButtonText: 'Ir a Cajas de Tesorería',
  },
];
