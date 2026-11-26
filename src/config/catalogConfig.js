/**
 * ============================================================================
 * CATÁLOGO COMERCIAL Y CONFIGURACIÓN DE PRECIOS — INDUSTRIAS COPAI GPS
 * ============================================================================
 * Archivo centralizado para editar precios, planes, categorías de vehículos,
 * números de contacto y enlaces sin modificar la estructura visual del sitio.
 */

export const BRAND_CONFIG = {
  companyName: 'Industrias CopAI',
  productName: 'CopAI GPS',
  domain: 'gps.industriascopai.com',
  platformUrl: 'https://industriascopai.com',
  whatsappNumber: '51974342536',
  whatsappDisplay: '+51 974 342 536',
  contactEmail: 'industriascopai@gmail.com',
  location: 'Perú — Cobertura Nacional 4G Multioperador',
  tagline: 'Ingeniería GPS europea 4G para todo tipo de vehículo.',
  subTagline:
    'Desde autos, camionetas particulares y motos hasta minivanes Mercedes-Benz, Renault, camiones y tráileres de carga pesada. Monitoreo en tiempo real desde nuestra App en Google Play Store, iPhone y Plataforma Web.',
  apps: {
    googlePlayStatus: 'Disponible en Google Play Store',
    iosStatus: 'Web App Nativa para iPhone & iPad (iOS)',
    webPlatformStatus: 'Consola Web Cloud en industriascopai.com',
  },
};

/**
 * Categorías de vehículos compatibles (Catálogo Universal)
 */
export const VEHICLE_CATEGORIES = [
  {
    id: 'particulares',
    badge: 'Uso Personal',
    title: 'Autos y Camionetas Particulares',
    subtitle: 'Pickups 4x4, SUVs, Sedanes y Vehículos de Uso Diario',
    description:
      'Protección silenciosa para tu camioneta o auto particular. Recibe alertas instantáneas con sirena en tu celular ante cualquier intento de desconexión de batería, consulta la ubicación exacta con nombre de calle y navega en un toque hasta donde está estacionado.',
    examples: ['Camionetas Pick-Up (Hilux, Amarok, Frontier, L200)', 'SUVs y Crossovers', 'Autos Sedán y Hatchback'],
    image: '/images/vehiculo-camioneta-particular.jpg',
    recommendedPlan: 'CopAI GPS Personal o Seguridad Plus',
    voltageSpec: 'Sistema 12V DC con batería interna de respaldo',
  },
  {
    id: 'multifamiliar',
    badge: 'Hasta 3 Usuarios por Cuenta',
    title: 'Multi-Vehículo Familiar',
    subtitle: '2 o más vehículos particulares en una sola cuenta familiar',
    description:
      '¿Tienes dos camionetas o el auto de la familia y quieres que tu esposo(a) o tus hijos también puedan ver dónde estás? Agrupa varios vehículos particulares bajo una misma cuenta y habilita hasta 3 usuarios familiares independientes sin pagar un plan empresarial.',
    examples: ['2 o 3 vehículos de la familia en un solo mapa', 'Hasta 3 accesos independientes (Padres e Hijos)', 'Alertas simultáneas en todos los celulares autorizados'],
    image: '/images/vehiculo-multifamiliar.jpg',
    recommendedPlan: 'CopAI GPS Personal (Multi-Vehículo)',
    voltageSpec: 'Gestión unificada sin costo corporativo adicional',
  },
  {
    id: 'minivanes',
    badge: 'Transporte de Pasajeros',
    title: 'Minivanes, Sprinter y Transporte Turístico',
    subtitle: 'Mercedes-Benz Sprinter, Renault Master, H1 y Flotas Interprovinciales',
    description:
      'Diseñado para unidades de transporte de pasajeros, turismo y personal que recorren carretera y ciudad. Control de exceso de velocidad configurable, botón físico SOS en cabina para el conductor, reproducción de rutas históricas y reportes consolidados en Excel y PDF.',
    examples: ['Mercedes-Benz Sprinter', 'Renault Master / Kangoo', 'Hyundai H1, Toyota Hiace, Volkswagen Crafter'],
    image: '/images/flota-mercedes-sprinter.jpg',
    recommendedPlan: 'CopAI GPS Seguridad Plus o Empresarial',
    voltageSpec: 'Cobertura nacional 4G + Memoria interna en zonas sin señal',
  },
  {
    id: 'camiones',
    badge: '12V y 24V Nativo',
    title: 'Camiones, Tráileres y Carga Pesada',
    subtitle: 'Tractocamiones, Furgones, Volquetes y Logística Regional',
    description:
      'Nuestros terminales europeos soportan de forma nativa sistemas eléctricos de 10V a 30V DC (12V y 24V) sin requerir reductores externos riesgosos. Audita tiempos reales de motor encendido, paradas en ruta, kilometraje exacto y aperturas o alertas de emergencia.',
    examples: ['Camiones y Tractocamiones 24V', 'Tráileres y Semirremolques', 'Furgones de Reparto y Maquinaria'],
    image: '/images/vehiculo-camion-trailer.jpg',
    recommendedPlan: 'CopAI GPS Empresarial / Flotas',
    voltageSpec: 'Rango eléctrico industrial 10 – 30V DC (12V / 24V)',
  },
  {
    id: 'motos',
    badge: 'Ultracompacto',
    title: 'Motos y Vehículos Compactos',
    subtitle: 'Motocicletas Personales, Delivery y Unidades Lineales',
    description:
      'Con solo 12 mm de espesor, el módulo europeo compacto se oculta fácilmente en espacios reducidos de motocicletas y vehículos menores. Cuenta con antenas de alta ganancia integradas, bajo consumo energético y alerta inmediata si intentan cortar la alimentación.',
    examples: ['Motocicletas urbanas y de ruta', 'Flotas de mensajería y reparto', 'Cuatrimotos y vehículos compactos'],
    image: '/images/vehiculo-moto.jpg',
    recommendedPlan: 'CopAI GPS Personal',
    voltageSpec: 'Diseño ultradelgado (79 × 43 × 12 mm) con batería Li-ion',
  },
];

/**
 * Planes comerciales oficiales con precios transparentes en Soles (PEN)
 */
export const PRICING_PLANS = [
  {
    id: 'personal',
    name: 'CopAI GPS Personal',
    shortName: 'Personal',
    hardwareCode: 'Serie Europea 4G Compact (FMC920)',
    tag: 'Ideal para Particulares, Familias y Motos',
    featured: false,
    description:
      'Rastreo satelital 4G de alta precisión para autos, camionetas particulares, motos o cuentas familiares con uno o varios vehículos.',
    equipmentAndInstallPrice: 790,
    annualServicePrice: 540,
    monthlyEquivalent: 45,
    firstYearTotal: 1330,
    renewalAnnualPrice: 540,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      '¿Tienes 2 o más vehículos particulares? Puedes agruparlos en tu misma cuenta y compartir el acceso hasta con 3 familiares manteniendo esta tarifa Personal por vehículo.',
    features: [
      'Terminal GPS Europeo 4G LTE con batería interna de respaldo',
      'Instalación profesional oculta incluida',
      'SIM de datos 4G multioperador activa todo el año',
      'Ubicación en vivo, estado de motor (ON/OFF) y voltaje de batería',
      'Alerta instantánea con sirena por desconexión de batería (Sabotaje)',
      'Historial completo de recorridos, paradas y velocidades',
      'Navegación directa "Llegar hasta mi vehículo" desde el celular',
      'Hasta 3 usuarios familiares con acceso desde App Android, iPhone y Web',
    ],
  },
  {
    id: 'seguridad_plus',
    name: 'CopAI GPS Seguridad Plus',
    shortName: 'Seguridad Plus',
    hardwareCode: 'Serie Europea 4G Avanzada + SOS (FMC130)',
    tag: 'Más Solicitado en Camionetas y Minivanes',
    featured: true,
    description:
      'Seguridad reforzada con hardware europeo de entradas múltiples y botón físico SOS de emergencia instalado discretamente en cabina.',
    equipmentAndInstallPrice: 990,
    annualServicePrice: 600,
    monthlyEquivalent: 50,
    firstYearTotal: 1590,
    renewalAnnualPrice: 600,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      'Compatible con cuentas particulares, multi-vehículo familiar (hasta 3 usuarios) y unidades de trabajo o transporte.',
    features: [
      'Terminal GPS Europeo 4G LTE Avanzado (10–30V DC para 12V y 24V)',
      'Botón físico SOS de pánico cableado en cabina + instalación profesional',
      'SIM de datos 4G multioperador activa durante toda la vigencia',
      'Alerta crítica de Botón SOS y Sabotaje de batería con sirena en celulares',
      'Control de excesos de velocidad y geocercas operativas',
      'Seguimiento en vivo, historial de rutas y reproductor de viajes',
      'Reportes de kilómetros recorridos y horas reales de motor encendido',
      'Acceso completo en Google Play Store, iPhone (iOS) y Plataforma Web',
    ],
  },
  {
    id: 'empresarial',
    name: 'CopAI GPS Empresarial',
    shortName: 'Empresarial / Flotas',
    hardwareCode: 'Serie Europea 4G Flotas + SOS (FMC130)',
    tag: 'Transporte, Minivanes, Camiones y Empresas',
    featured: false,
    description:
      'Plataforma centralizada para empresas de transporte, flotas de minivanes (Sprinter, Renault), camiones de carga y logística.',
    equipmentAndInstallPrice: 990,
    annualServicePrice: 780,
    monthlyEquivalent: 65,
    firstYearTotal: 1770,
    renewalAnnualPrice: 780,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      'Subdominio propio (tuempresa.industriascopai.com), logotipo corporativo e integraciones a medida se cotizan por separado.',
    features: [
      'Terminal GPS Europeo 4G LTE Industrial (12V / 24V) + Botón físico SOS',
      'Panel centralizado de monitoreo multi-flota en tiempo real',
      'Administración de vehículos, fichas técnicas y conductores asignados',
      'Accesos diferenciados por roles (Administrador de Flota y Operadores)',
      'Bandeja de atención y auditoría de alertas (SOS, Sabotaje, Velocidad)',
      'Reportes gerenciales exportables en Excel y PDF con gráficas operativas',
      'App móvil en Google Play Store, iPhone y Consola de Despacho Web',
      'Soporte técnico y acompañamiento operativo empresarial',
    ],
  },
];

/**
 * Especificaciones de los equipos de manufactura europea
 */
export const EUROPEAN_HARDWARE = [
  {
    id: 'fmc920',
    badge: 'Estándar Europeo Compacto',
    modelTitle: 'Terminal Europeo 4G Compact',
    referenceCode: 'Serie Teltonika FMC920 4G LTE',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc920-copai.jpg',
    idealFor: 'Autos particulares, Camionetas Pick-Up, SUVs, Motos y Cuentas Familiares',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC (Sistemas de 12V y 24V)' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh integrada (detecta corte de energía)' },
      { label: 'Dimensiones', value: '79 × 43 × 12 mm (Ultradelgado para ocultamiento seguro)' },
      { label: 'Memoria Offline', value: '128 MB Flash (guarda rutas en zonas sin cobertura celular)' },
      { label: 'Sensores', value: 'Detección de ignición, acelerómetro de impacto y desconexión (Unplug)' },
    ],
  },
  {
    id: 'fmc130',
    badge: 'Estándar Europeo Avanzado & Industrial',
    modelTitle: 'Terminal Europeo 4G Pro + SOS',
    referenceCode: 'Serie Teltonika FMC130 4G LTE',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc130-copai.jpg',
    idealFor: 'Camionetas de trabajo, Minivanes Mercedes-Benz / Renault, Camiones 24V, Tráileres y Flotas',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0 de alto desempeño' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC con protección contra sobretensiones' },
      { label: 'Entradas dedicadas', value: 'Ignición + Entrada digital dedicada a Botón Físico SOS en cabina' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh con alerta instantánea de sabotaje 0V' },
      { label: 'Dimensiones', value: '65 × 56.6 × 20.6 mm de arquitectura industrial robusta' },
      { label: 'Memoria Offline', value: 'Hasta 220,000 registros históricos en zonas de carretera sin señal' },
    ],
  },
];

/**
 * Capacidades reales verificadas de la plataforma y aplicaciones móviles CopAI GPS
 */
export const PLATFORM_CAPABILITIES = [
  {
    title: 'App en Google Play Store, iPhone y Web',
    description:
      'Monitorea desde cualquier lugar. Contamos con aplicación oficial en Google Play Store para Android, Web App optimizada para iPhone (iOS) y portal web de escritorio.',
  },
  {
    title: 'Alertas de Bolsillo con Sirena (Sabotaje y SOS)',
    description:
      'Si desconectan la batería del vehículo o presionan el botón SOS, tu celular recibe una notificación crítica de alta prioridad incluso con la pantalla bloqueada.',
  },
  {
    title: 'Navegación "Llegar hasta el Vehículo"',
    description:
      'Visualiza la calle o avenida exacta donde se encuentra tu unidad y abre la ruta directa paso a paso desde tu ubicación actual hasta tu vehículo con un solo toque.',
  },
  {
    title: 'Reproductor de Historial y Paradas',
    description:
      'Consulta recorridos por día, ayer, 24 horas o rangos personalizados. Reproduce el trayecto en el mapa con puntos de parada, velocidades y kilometraje exacto.',
  },
  {
    title: 'Acceso Familiar Multi-Usuario (Hasta 3 Personas)',
    description:
      'En cuentas particulares puedes habilitar hasta 3 miembros de tu familia con su propio correo y contraseña para que supervisen el vehículo simultáneamente.',
  },
  {
    title: 'Reportes Consolidados en Excel y PDF',
    description:
      'Descarga reportes listos para auditoría con kilómetros recorridos, horas reales de motor encendido, velocidad máxima y desglose de alertas atendidas.',
  },
];

/**
 * Preguntas frecuentes (FAQ) comerciales y técnicas
 */
export const FAQ_ITEMS = [
  {
    question: '¿El GPS es compatible con cualquier marca de camioneta, auto, minivan, camión o moto?',
    answer:
      'Sí. Utilizamos terminales GPS europeos con rango eléctrico nativo de 10V a 30V DC. Esto permite instalarlos de forma segura tanto en motos, autos y camionetas particulares de 12V como en minivanes (Mercedes-Benz Sprinter, Renault Master) y camiones o tráileres de 24V.',
  },
  {
    question: '¿Cómo funciona el pago del primer año y la renovación?',
    answer:
      'El modelo comercial es 100% transparente y sin sorpresas mensuales: antes de la instalación y activación se abona el equipo con instalación más el primer año completo de servicio (que ya incluye el chip SIM de datos 4G multioperador y el acceso a la plataforma). A partir del segundo año, únicamente pagas la renovación anual del servicio.',
  },
  {
    question: 'Tengo 2 camionetas particulares y quiero que mi esposa e hijo también las vean. ¿Necesito el plan Empresarial?',
    answer:
      'No. En CopAI GPS puedes registrar 2 o más vehículos particulares bajo tu misma cuenta manteniendo el Plan Personal o Seguridad Plus, y además tienes incluido el acceso para hasta 3 usuarios familiares con sus propios correos y contraseñas sin costo adicional.',
  },
  {
    question: '¿Tienen aplicación para celular Android y iPhone?',
    answer:
      'Sí. Contamos con nuestra aplicación para dispositivos Android en Google Play Store, acceso directo como Web App para iPhone (iOS) con notificaciones push y nuestra consola web completa en industriascopai.com.',
  },
  {
    question: '¿Qué sucede si el vehículo pasa por una carretera en provincia donde no hay señal de celular?',
    answer:
      'El posicionamiento GPS es satelital y nunca se detiene. Cuando el vehículo cruza un tramo sin cobertura celular, el equipo europeo almacena hasta 220,000 puntos de ruta en su memoria interna y los transmite automáticamente apenas recupera señal 4G, sin perder ni un kilómetro del recorrido.',
  },
  {
    question: '¿Qué pasa si intentan desconectar la batería del vehículo?',
    answer:
      'El dispositivo cuenta con una batería interna de respaldo Li-Ion y detección instantánea de desconexión. En el momento en que cae el voltaje principal, el equipo envía una alerta crítica de Sabotaje a tu celular y a la plataforma web.',
  },
];

/**
 * Helper para generar enlace directo de cotización por WhatsApp
 */
export function buildWhatsAppUrl(customMessage) {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
}

/**
 * Helper para generar enlace directo de cotización por Correo (industriascopai@gmail.com)
 */
export function buildMailtoUrl(subject, bodyText) {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(bodyText);
  return `mailto:${BRAND_CONFIG.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}

