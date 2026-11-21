import { HelpTopic } from './help-topic.types';

export const CRM_HELP_TOPICS: HelpTopic[] = [
  {
    id: 'crm-add-customer',
    roles: ['CRM', 'MASTER', 'ADMIN'],
    category: 'Fidelización CRM',
    question: '¿Cómo dar de alta un cliente con el selector de dominio (@gmail, etc.)?',
    summary:
      'El formulario asistido permite ingresar solo el usuario del correo y elegir el dominio de un enum para evitar errores tipográficos.',
    steps: [
      'Ingrese a "Clientes (CRM)" en el menú superior o barra de navegación.',
      'Presione el botón "+ Agregar Cliente".',
      'Escriba los Nombres y Apellidos del cliente (ej. Alejandro Briozzo).',
      'En el campo de correo, ingrese únicamente el nombre de usuario (ej. ale.briozzo).',
      'En el menú desplegable adyacente, elija el dominio: @gmail.com, @hotmail.com, @outlook.com, @yahoo.com, @icloud.com o seleccione "Otro dominio...".',
      'Verifique el campo bloqueado inferior que muestra en tiempo real el correo unificado completo con la insignia "Formato Válido".',
      'Seleccione el descuento promocional tocando cualquiera de los botones rápidos (5%, 10%, 15%, 20%, 25%) o tipee un valor personalizado.',
      'Presione "Guardar Cliente". El cliente quedará registrado con fecha y hora automática.',
    ],
    tips: [
      'Si copia y pega un email completo con "@", el sistema lo detecta y separa el usuario y dominio automáticamente.',
    ],
    targetScreen: 'CLIENTES',
    actionButtonText: 'Ir a Clientes CRM',
  },
  {
    id: 'crm-renew-discount',
    roles: ['CRM', 'MASTER', 'ADMIN'],
    category: 'Fidelización CRM',
    question: '¿Cómo renovar o reasignar el descuento a un cliente recurrente?',
    summary:
      'Cuando un cliente habitual ya utilizó su descuento en caja, el área de CRM puede otorgarle un nuevo beneficio.',
    steps: [
      'En la pantalla "Clientes (CRM)", busque al cliente por su nombre o correo en el buscador.',
      'Haga clic en el botón "Editar % CRM" (ícono de lápiz) de la fila del cliente.',
      'Seleccione el nuevo porcentaje promocional con los botones de acceso rápido (5%, 10%, 15%, 20%, 25%) o tipee el valor deseado.',
      'Presione "Guardar Cliente".',
      'El beneficio pasará inmediatamente a estado ACTIVO para que el cajero lo aplique en su próxima compra en el mostrador.',
    ],
    targetScreen: 'CLIENTES',
    actionButtonText: 'Ir a Clientes CRM',
  },
  {
    id: 'crm-export-report',
    roles: ['CRM', 'MASTER', 'ADMIN'],
    category: 'Fidelización CRM',
    question: '¿Cómo generar y exportar el informe de clientes a Excel o PDF?',
    summary:
      'Permite auditar el padrón de clientes fidelizados de la empresa.',
    steps: [
      'En la vista "Clientes (CRM)", presione el botón "Informe CRM".',
      'Seleccione los filtros deseados: rango de fechas (Desde / Hasta) y criterio de ordenamiento.',
      'Presione "Excel (CSV)" para descargar una planilla estructurada con cabecera oficial de la empresa.',
      'O presione "Imprimir / PDF" para abrir la vista imprimible con métricas de clientes activos y promedio de descuentos.',
    ],
    targetScreen: 'CLIENTES',
    actionButtonText: 'Abrir Clientes CRM',
  },
  {
    id: 'crm-permissions',
    roles: ['CRM'],
    category: 'Reglas del Sistema',
    question: '¿Por qué el usuario CRM no puede ingresar a ventas ni abrir cajas?',
    summary:
      'Por seguridad contable y auditoría, el sistema aplica el principio de menor privilegio (RBAC).',
    steps: [
      'El perfil CRM está dedicado 100% a la fidelización de clientes y asignación de descuentos.',
      'Para evitar conflictos de interés contables, los operadores CRM no pueden cobrar ventas ni registrar egresos de dinero.',
      'La facturación en mostrador es potestad exclusiva de los cajeros con caja habilitada.',
    ],
  },
];
