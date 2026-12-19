/**
 * ============================================================================
 * CATÁLOGO COMERCIAL Y CONFIGURACIÓN DE PRECIOS — INDUSTRIAS COPAI GPS
 * ============================================================================
 * Fuente única de verdad para precios públicos (B2C), mayoristas (B2B),
 * licencias de distribuidor, renovaciones, servicios empresariales adicionales,
 * especificaciones de hardware, categorías vehiculares y FAQ.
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
  tagline: 'Tecnología GPS europea 4G, seguridad vehicular e ingeniería para flotas y distribuidores en todo el Perú.',
  subTagline:
    'Rastreo satelital en tiempo real, inmovilización remota segura, vigilancia Anti-Jammer RF 24/7, Modo Resguardo 20 m individual, detección de choques y alerta de sabotaje. Soluciones llave en mano para clientes finales, empresas y socios distribuidores a nivel nacional.',
  apps: {
    googlePlayStatus: 'App oficial en Google Play Store (Android)',
    iosStatus: 'Web App Nativa para iPhone & iPad (iOS)',
    webPlatformStatus: 'Consola Web Cloud 24/7 en industriascopai.com',
  },
};

/**
 * 1. PLANES B2C — CLIENTES FINALES (Precios oficiales en Soles - PEN)
 * Todos los planes incluyen: equipo Teltonika 4G original, instalación estándar,
 * accesorios correspondientes, configuración, SIM IoT y acceso a la plataforma
 * durante los primeros 12 meses.
 */
export const PRICING_PLANS = [
  {
    id: 'personal',
    name: 'CopAI GPS Personal',
    shortName: 'Personal',
    hardwareModel: 'Teltonika FMC920 4G',
    hardwareCode: 'Teltonika FMC920 4G LTE · Compacto',
    tag: 'Rastreo Esencial · Autos, Motos y Familias',
    featured: false,
    highlightBadge: null,
    includesEngineCut: false,
    includesSosButton: false,
    firstYearTotal: 899,
    renewalAnnualPrice: 390,
    monthlyRenewalEquivalent: 32.5,
    priceUnitLabel: 'por vehículo',
    summaryIncludes:
      'Incluye equipo Teltonika FMC920 4G, instalación estándar, accesorios, configuración, SIM IoT y plataforma los primeros 12 meses.',
    description:
      'Rastreo vehicular satelital 4G de precisión europea con aplicación móvil, plataforma web, historial de rutas limpio, geocercas / Modo Resguardo y alertas compatibles 24/7.',
    multiVehicleNote:
      'Compatible con cuentas familiares multi-vehículo (hasta 3 usuarios independientes sin costo adicional).',
    features: [
      'Terminal original Teltonika FMC920 4G LTE con batería interna de respaldo',
      'Instalación estándar oculta, accesorios, configuración y SIM IoT por 12 meses',
      'Rastreo satelital en vivo en App Android, Web App iPhone (iOS) y plataforma web',
      'Historial de rutas con filtro anti-telaraña, paradas, kilometraje y horas motor',
      'Geocercas y Modo Resguardo 20 m individual con aviso "¿Fuiste tú?" al encender',
      'Alertas compatibles: Anti-Jammer RF 24/7, Sabotaje de batería, Choque/Caída y Velocidad',
      'Hasta 3 usuarios familiares independientes por cuenta particular',
    ],
  },
  {
    id: 'seguridad_plus',
    name: 'CopAI GPS Seguridad Plus',
    shortName: 'Seguridad Plus',
    hardwareModel: 'Teltonika FMC920 4G',
    hardwareCode: 'Teltonika FMC920 4G LTE + Inmovilización Segura',
    tag: 'Más Elegido · Inmovilización Remota Segura',
    featured: true,
    highlightBadge: 'Más Solicitado · Seguridad Activa',
    includesEngineCut: true,
    includesSosButton: false,
    firstYearTotal: 1249,
    renewalAnnualPrice: 490,
    monthlyRenewalEquivalent: 40.8,
    priceUnitLabel: 'por vehículo',
    summaryIncludes:
      'Incluye equipo Teltonika FMC920 4G, kit de inmovilización segura, instalación estándar, configuración, SIM IoT y plataforma los primeros 12 meses.',
    description:
      'Todas las funcionalidades del plan Personal más bloqueo remoto seguro de motor y funciones avanzadas de seguridad para máxima protección antirobo.',
    multiVehicleNote:
      'Inmovilización remota segura sujeta a compatibilidad eléctrica y validación de instalación vehicular.',
    features: [
      'Todo lo incluido en el plan CopAI GPS Personal (Teltonika FMC920 4G + 12 meses)',
      'Bloqueo remoto seguro desde celular/web con contraseña obligatoria (vía GPRS sin SMS)',
      'Protección vial activa: impide ejecutar el bloqueo si la unidad supera los 20 km/h',
      'Instalación automotriz con relé de seguridad NC y validación técnica previa',
      'Historial auditable de comandos de bloqueo y desbloqueo de motor',
      'Funciones avanzadas de seguridad: Modo Resguardo 20 m, Anti-Jammer RF 24/7 y Sabotaje',
      'Notificaciones Push prioritarias en Android, iPhone (iOS) y Web incluso con pantalla bloqueada',
    ],
  },
  {
    id: 'empresarial',
    name: 'CopAI GPS Empresarial',
    shortName: 'Empresarial',
    hardwareModel: 'Teltonika FMC130 4G',
    hardwareCode: 'Teltonika FMC130 4G LTE Industrial · 12 Pines',
    tag: 'Flotas, Minivanes, Camiones 24V y Empresas',
    featured: false,
    highlightBadge: 'Hardware Industrial + SOS',
    includesEngineCut: true,
    includesSosButton: true,
    firstYearTotal: 1499,
    renewalAnnualPrice: 590,
    monthlyRenewalEquivalent: 49.2,
    priceUnitLabel: 'por vehículo',
    summaryIncludes:
      'Incluye equipo industrial Teltonika FMC130 4G, kit de bloqueo remoto seguro, botón SOS físico, instalación estándar, SIM IoT y plataforma por 12 meses.',
    description:
      'Todas las funcionalidades de Seguridad Plus más terminal industrial FMC130 (12V/24V nativo), botón físico SOS en cabina y permisos de administración empresarial.',
    multiVehicleNote:
      'Incluye gestión de roles (Gerente, Operador y Propietario individual) y reportes consolidados en Excel y PDF.',
    features: [
      'Todo lo incluido en Seguridad Plus con hardware industrial Teltonika FMC130 4G (12 pines)',
      'Soporte eléctrico nativo 10–30 V DC (ideal para minivanes, camiones y maquinaria 12V/24V)',
      'Botón físico SOS oculto en cabina con alerta prioritaria de sirena y ubicación exacta',
      'Bloqueo remoto seguro sujeto a compatibilidad y validación técnica del vehículo',
      'Permisos de administración empresarial: Gerente, Operadores y Propietarios por unidad',
      'Reportes gerenciales exportables en Excel y PDF (kilometraje, horas de motor y alertas)',
      'Memoria interna offline (hasta 220,000 registros) para rutas en carretera y provincia',
    ],
  },
];

/**
 * 2, 3, 4 y 5. PROGRAMA B2B — SOCIOS DISTRIBUIDORES A NIVEL NACIONAL
 */
export const DISTRIBUTOR_PROGRAM = {
  badge: 'Programa Nacional de Socios Distribuidores B2B',
  title: 'Distribuye tecnología CopAI GPS en tu ciudad con márgenes reales y marca propia.',
  subtitle:
    'Inicia o escala tu negocio de seguridad vehicular en cualquier región del Perú. Te entregamos kits Teltonika 4G originales pre-configurados, probados, con SIM IoT, plataforma por 12 meses y empaque profesional de Industrias CopAI.',
  license: {
    annualPrice: 299,
    freeMinUnits: 5,
    launchPromoSlots: 3,
    billingNote: 'La licencia profesional de S/ 299 anuales se cobra por distribuidor, no por vehículo.',
    renewalNote: 'A partir del segundo año, todos los distribuidores renuevan su licencia por S/ 299 anuales.',
  },
  kitIncludes: [
    'GPS Teltonika 4G original (FMC920 o FMC130 según plan)',
    'Accesorios correspondientes al plan (arnés, kit de relé y/o botón SOS)',
    'Configuración completa y pruebas técnicas previas al despacho',
    'SIM IoT activa y acceso a plataforma CopAI GPS durante los primeros 12 meses',
    'Empaque comercial profesional de Industrias CopAI',
  ],
  logisticsNote:
    'La instalación es responsabilidad del distribuidor. El costo de envío nacional se cotiza por separado según destino y volumen.',
  plans: [
    {
      id: 'personal',
      name: 'Personal',
      equipment: 'Teltonika FMC920 4G',
      accessories: 'Equipo + arnés + SIM IoT + plataforma 12 meses + empaque CopAI',
      wholesalePrice: 399,
      suggestedPublicPrice: 899,
      renewalMonthlyB2B: 20,
      renewalAnnualB2B: 199,
      suggestedRenewalB2C: 390,
      grossMarginPerSale: 500, // 899 - 399
      estimatedOperatingMargin: 390, // descontando instalación, movilidad y envío individual ref. S/ 110
      defaultInstallAndMobilityCost: 90,
      defaultUnitShippingEstimate: 20,
      annualRenewalMarginPerVehicle: 191, // 390 - 199
    },
    {
      id: 'seguridad_plus',
      name: 'Seguridad Plus',
      equipment: 'Teltonika FMC920 4G + Kit Bloqueo',
      accessories: 'Equipo + kit relé automotriz + SIM IoT + plataforma 12 meses + empaque CopAI',
      wholesalePrice: 489,
      suggestedPublicPrice: 1249,
      renewalMonthlyB2B: 25,
      renewalAnnualB2B: 249,
      suggestedRenewalB2C: 490,
      grossMarginPerSale: 760, // 1249 - 489
      estimatedOperatingMargin: 580, // descontando instalación, movilidad y envío individual ref. S/ 180
      defaultInstallAndMobilityCost: 160,
      defaultUnitShippingEstimate: 20,
      annualRenewalMarginPerVehicle: 241, // 490 - 249
    },
    {
      id: 'empresarial',
      name: 'Empresarial',
      equipment: 'Teltonika FMC130 4G + Bloqueo + SOS',
      accessories: 'Equipo industrial 12 pines + kit relé + botón SOS + SIM IoT + plataforma 12 meses + empaque CopAI',
      wholesalePrice: 589,
      suggestedPublicPrice: 1499,
      renewalMonthlyB2B: 30,
      renewalAnnualB2B: 299,
      suggestedRenewalB2C: 590,
      grossMarginPerSale: 910, // 1499 - 589
      estimatedOperatingMargin: 690, // descontando instalación, movilidad y envío individual ref. S/ 220
      defaultInstallAndMobilityCost: 200,
      defaultUnitShippingEstimate: 20,
      annualRenewalMarginPerVehicle: 291, // 590 - 299
    },
  ],
  benefits: [
    {
      title: 'Panel Independiente con tu Identidad',
      description:
        'Administra tu propia cartera de clientes, stock de dispositivos y alertas en un entorno privado con tu logo y color corporativo.',
    },
    {
      title: 'Kits Probados y Listos para Instalar',
      description:
        'Cada kit se entrega configurado, validado en banco, con SIM IoT y empaque de Industrias CopAI para reducir tiempos en taller.',
    },
    {
      title: 'Doble Fuente de Ingresos',
      description:
        'Genera utilidad en la venta inicial del kit instalado y construye ingresos recurrentes cada año con las renovaciones de tu cartera.',
    },
    {
      title: 'Cobertura y Soporte a Nivel Nacional',
      description:
        'Despachos a todo el Perú, documentación técnica para electricistas automotrices y acompañamiento comercial directo.',
    },
  ],
};

/**
 * 7. SERVICIOS EMPRESARIALES ADICIONALES (Solo servicios realmente disponibles)
 */
export const ENTERPRISE_ADDON_SERVICES = [
  {
    id: 'gestion-flotas',
    badge: 'Operación Mensual',
    title: 'Gestión Avanzada de Flotas',
    priceLabel: 'S/ 99',
    priceUnit: '/ mes por empresa',
    description:
      'Acompañamiento operativo para empresas de transporte: configuración de políticas de velocidad, auditoría de reportes Excel/PDF y soporte prioritario para tu equipo de monitoreo.',
    highlights: [
      'Asistencia operativa en paneles multi-usuario (Gerente, Operador, Propietario)',
      'Configuración de límites de velocidad y reportes periódicos',
      'Atención técnica prioritaria para la flota activa',
    ],
  },
  {
    id: 'personalizacion-corporativa',
    badge: 'Implementación Única',
    title: 'Personalización Corporativa Avanzada',
    priceLabel: 'S/ 299',
    priceUnit: 'por implementación',
    description:
      'Despliegue con identidad visual de tu empresa: subdominio dedicado (tuempresa.industriascopai.com), logotipo corporativo, paleta de color e ícono instalable en iOS y Android.',
    highlights: [
      'Subdominio propio bajo industriascopai.com',
      'Logo corporativo, colores y Web App instalable personalizada',
      'Configuración inicial de roles y estructura de usuarios',
    ],
  },
  {
    id: 'capacitacion',
    badge: 'Equipo Técnico y Operativo',
    title: 'Capacitación Especializada',
    priceLabel: 'Desde S/ 199',
    priceUnit: 'por sesión',
    description:
      'Entrenamiento práctico para gerentes, operadores de monitoreo o técnicos instaladores sobre uso de plataforma, atención de alertas y buenas prácticas de instalación segura.',
    highlights: [
      'Manejo completo de consola web, alertas e historial de rutas',
      'Protocolo seguro de inmovilización remota y Modo Resguardo',
      'Guía técnica de instalación automotriz 12V / 24V',
    ],
  },
  {
    id: 'integraciones-api',
    badge: 'A Medida',
    title: 'Integraciones API',
    priceLabel: 'Previa cotización',
    priceUnit: 'según alcance técnico',
    description:
      'Evaluación e integración a medida para conectar telemetría, ubicación o reportes de tu flota con tus sistemas administrativos o ERP internos.',
    highlights: [
      'Levantamiento de requerimientos y arquitectura técnica',
      'Cotización cerrada según volumen y endpoints requeridos',
      'Acompañamiento durante pruebas y puesta en producción',
    ],
  },
];

/**
 * 6 Capas de Seguridad Activa Implementadas en CopAI GPS
 */
export const SECURITY_LAYERS = [
  {
    id: 'motor',
    badge: 'Seguridad Plus y Empresarial',
    title: 'Inmovilización Remota Segura',
    accent: 'emerald',
    description:
      'Bloqueo y desbloqueo remoto desde tu celular con contraseña y protección vial inteligente (solo ejecuta a ≤ 20 km/h). Función sujeta a compatibilidad eléctrica y validación de instalación vehicular.',
    includedIn: 'Planes Seguridad Plus y Empresarial',
  },
  {
    id: 'jammer',
    badge: 'Hardware 24/7',
    title: 'Detección Anti-Jammer RF 24/7',
    accent: 'violet',
    description:
      'Vigilancia por hardware Teltonika siempre activa las 24 horas sin falsas alarmas por sueño o estacionamiento subterráneo. Detecta interferencia RF real de inhibidores de señal.',
    includedIn: 'Incluido 24/7 en todos los planes',
  },
  {
    id: 'resguardo',
    badge: 'Escudo Individual',
    title: 'Modo Resguardo 20 m ("¿Fuiste tú?")',
    accent: 'indigo',
    description:
      'Activa tu escudo privado por vehículo al estacionar (permanece activo los días que decidas). Si encienden el motor pregunta "¿Fuiste tú?"; si lo remolcan o desplazan > 20 m, alerta al instante.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'choque',
    badge: 'Acelerómetro Europeo',
    title: 'Detección de Choques y Caídas',
    accent: 'fuchsia',
    description:
      'Sensor inercial calibrado para impactos reales o caídas en motocicleta (sin falsas alarmas por baches), notificando con ubicación exacta y velocidad registrada.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'sabotaje',
    badge: 'Batería Interna Li-Ion',
    title: 'Alerta de Sabotaje de Batería',
    accent: 'orange',
    description:
      'La batería interna de respaldo detecta de inmediato cualquier corte o desconexión de la batería principal de 12V o 24V y envía notificación prioritaria a tus dispositivos.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'panico',
    badge: 'SOS + Control Vial',
    title: 'Botón Físico SOS y Control de Velocidad',
    accent: 'red',
    description:
      'Botón físico oculto en cabina con alerta prioritaria de sirena en el Plan Empresarial, más avisos inteligentes de exceso de velocidad sin spam en todos los planes.',
    includedIn: 'Velocidad en todos · Botón SOS en Empresarial',
  },
];

/**
 * Categorías de vehículos compatibles
 */
export const VEHICLE_CATEGORIES = [
  {
    id: 'particulares',
    badge: 'Uso Personal',
    title: 'Autos y Camionetas Particulares',
    subtitle: 'Pickups 4x4, SUVs, Sedanes y Vehículos de Uso Diario',
    description:
      'Protección completa para tu camioneta o auto particular. Rastreo 4G en tiempo real, Modo Resguardo 20 m al estacionar, Anti-Jammer RF 24/7 y opción de inmovilización remota segura.',
    examples: ['Camionetas Pick-Up (Hilux, Amarok, Frontier, L200)', 'SUVs y Crossovers', 'Autos Sedán, Hatchback y Taxis'],
    image: '/images/vehiculo-camioneta-particular.jpg',
    recommendedPlan: 'Personal (S/ 899) o Seguridad Plus (S/ 1,249)',
    voltageSpec: 'Sistema 12V DC con batería interna de respaldo',
  },
  {
    id: 'multifamiliar',
    badge: 'Hasta 3 Usuarios por Cuenta',
    title: 'Multi-Vehículo Familiar',
    subtitle: '2 o más vehículos particulares en una sola cuenta familiar',
    description:
      'Agrupa los vehículos de tu familia en un mismo mapa con hasta 3 accesos individuales independientes. Cada familiar administra su propio Modo Resguardo por unidad sin interferencias.',
    examples: ['2 o más vehículos familiares en un solo mapa', 'Hasta 3 accesos independientes (Padres e Hijos)', 'Control seguro con contraseña personal'],
    image: '/images/vehiculo-multifamiliar.jpg',
    recommendedPlan: 'Personal (S/ 899) o Seguridad Plus (S/ 1,249)',
    voltageSpec: 'Gestión familiar unificada sin costo corporativo extra',
  },
  {
    id: 'minivanes',
    badge: 'Transporte de Pasajeros',
    title: 'Minivanes, Sprinter y Transporte Turístico',
    subtitle: 'Mercedes-Benz Sprinter, Renault Master, H1 y Flotas Interprovinciales',
    description:
      'Diseñado para transporte de pasajeros, turismo y personal en ciudad y carretera. Incluye botón físico SOS en cabina, roles Gerente/Operador/Propietario, historial limpio y reportes Excel y PDF.',
    examples: ['Mercedes-Benz Sprinter', 'Renault Master / Kangoo', 'Hyundai H1, Toyota Hiace, Volkswagen Crafter'],
    image: '/images/flota-mercedes-sprinter.jpg',
    recommendedPlan: 'Seguridad Plus (S/ 1,249) o Empresarial (S/ 1,499)',
    voltageSpec: 'Cobertura nacional 4G + memoria interna offline',
  },
  {
    id: 'camiones',
    badge: '12V y 24V Nativo',
    title: 'Camiones, Tráileres y Carga Pesada',
    subtitle: 'Tractocamiones, Furgones, Volquetes y Operaciones Mineras',
    description:
      'Terminal industrial europeo Teltonika FMC130 con rango eléctrico nativo de 10V a 30V DC (12V y 24V) sin reductores riesgosos, botón SOS, inmovilización segura y reportes gerenciales.',
    examples: ['Camiones y Tractocamiones 24V', 'Unidades y volquetes en ruta minera', 'Furgones de reparto y carga nacional'],
    image: '/images/vehiculo-camion-trailer.jpg',
    recommendedPlan: 'CopAI GPS Empresarial (S/ 1,499)',
    voltageSpec: 'Rango eléctrico industrial 10 – 30V DC (12V / 24V)',
  },
  {
    id: 'motos',
    badge: 'Ultracompacto + Anticaída',
    title: 'Motos y Vehículos Compactos',
    subtitle: 'Motocicletas Personales, Delivery y Unidades Lineales',
    description:
      'Con solo 12 mm de espesor se instala de forma discreta en cualquier motocicleta. Integra detección calibrada de caídas, Modo Resguardo contra levante/remolque y bloqueo seguro.',
    examples: ['Motocicletas urbanas y de ruta', 'Flotas de mensajería y reparto', 'Cuatrimotos y vehículos compactos'],
    image: '/images/vehiculo-moto.jpg',
    recommendedPlan: 'Personal (S/ 899) o Seguridad Plus (S/ 1,249)',
    voltageSpec: 'Ultradelgado (79 × 43 × 12 mm) + sensor de inclinación y caída',
  },
];

/**
 * Hardware Europeo Oficial Teltonika (Lituania)
 */
export const EUROPEAN_HARDWARE = [
  {
    id: 'fmc920',
    badge: 'Planes Personal y Seguridad Plus',
    modelTitle: 'Teltonika FMC920 4G LTE',
    referenceCode: 'Terminal Europeo Compacto · 5 Pines',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc920-copai.jpg',
    idealFor: 'Autos particulares, camionetas Pick-Up, SUVs, taxis, motos y cuentas familiares',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + SIM IoT Multioperador Nacional' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC (Compatible 12V y 24V)' },
      { label: 'Inmovilización Segura', value: 'Salida DOUT1 (Plan Seguridad Plus · sujeto a validación)' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh integrada (alerta sabotaje 0V)' },
      { label: 'Dimensiones', value: '79 × 43 × 12 mm (Perfil ultradelgado)' },
      { label: 'Seguridad Activa', value: 'Ignición, Remolque, Choque/Caída y Anti-Jammer RF 24/7' },
    ],
  },
  {
    id: 'fmc130',
    badge: 'Plan Empresarial / Flotas',
    modelTitle: 'Teltonika FMC130 4G LTE',
    referenceCode: 'Terminal Europeo Industrial · 12 Pines',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc130-copai.jpg',
    idealFor: 'Empresas de transporte, minivanes Sprinter/Master, camiones 24V, tráileres y minería',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0 de alto desempeño' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC industrial con protección contra picos' },
      { label: 'Entradas / Salidas', value: '12 Pines: Ignición + Botón SOS físico + Salida DOUT1' },
      { label: 'Seguridad Activa', value: 'Anti-Jammer RF 24/7, Choque calibrado, Remolque y Sabotaje' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh con aviso inmediato de corte eléctrico' },
      { label: 'Memoria Offline', value: 'Hasta 220,000 registros históricos en zonas sin cobertura' },
    ],
  },
];

/**
 * Capacidades reales verificadas de la plataforma CopAI GPS
 */
export const PLATFORM_CAPABILITIES = [
  {
    title: 'Inmovilización Remota Segura',
    description:
      'Control de bloqueo/desbloqueo desde el celular o la web con contraseña obligatoria y validación de velocidad ≤ 20 km/h (sujeta a compatibilidad y validación vehicular).',
  },
  {
    title: 'Modo Resguardo 20 m + Anti-Jammer 24/7',
    description:
      'Escudo individual persistente por vehículo con aviso "¿Fuiste tú?" al encender el motor, detección de remolque/desplazamiento y detección RF Anti-Jammer 24/7.',
  },
  {
    title: 'Alertas Inteligentes sin Ruido Innecesario',
    description:
      'Sirena de alta prioridad reservada para emergencias SOS y tonos armónicos claros para sabotaje, choque, resguardo o velocidad, con notificaciones Push en Android e iOS.',
  },
  {
    title: 'Historial de Rutas Preciso (Sin Telarañas)',
    description:
      'Coordenadas de doble precisión (64 bits) y filtrado anti-rebote en cocheras techadas, con reproductor de recorrido, paradas exactas y horas reales de motor.',
  },
  {
    title: 'Roles Corporativos y Acceso Familiar',
    description:
      'En empresas: Gerente, Operador y Propietario individual (que visualiza únicamente sus unidades). En cuentas particulares: hasta 3 usuarios familiares independientes.',
  },
  {
    title: 'Reportes Consolidados en Excel y PDF',
    description:
      'Exporta en segundos kilometraje recorrido, horas de motor encendido, velocidad máxima y desglose completo de alertas por vehículo o flota.',
  },
];

/**
 * Preguntas frecuentes (FAQ) actualizadas con precios oficiales vigentes
 */
export const FAQ_ITEMS = [
  {
    question: '¿Qué incluye el precio inicial de los planes Personal (S/ 899), Seguridad Plus (S/ 1,249) y Empresarial (S/ 1,499)?',
    answer:
      'Todos los planes incluyen el equipo Teltonika 4G original, instalación estándar, accesorios correspondientes, configuración técnica, SIM IoT y acceso completo a la plataforma web y móvil durante los primeros 12 meses. A partir del segundo año solo pagas la renovación anual: S/ 390 (Personal), S/ 490 (Seguridad Plus) o S/ 590 (Empresarial).',
  },
  {
    question: '¿Cómo funciona la inmovilización remota segura de motor?',
    answer:
      'Disponible en los planes Seguridad Plus y Empresarial. Exige confirmación con tu contraseña y bloquea automáticamente la ejecución si el vehículo circula por encima de 20 km/h. La instalación emplea un relé automotriz en configuración segura y está sujeta a compatibilidad eléctrica y validación técnica previa en cada vehículo.',
  },
  {
    question: '¿Cómo funciona el Programa de Socios Distribuidores B2B?',
    answer:
      'Adquieres kits mayoristas completos listos para instalar (Personal S/ 399, Seguridad Plus S/ 489, Empresarial S/ 589) que ya incluyen GPS Teltonika original, accesorios, configuración, pruebas, SIM IoT, plataforma por 12 meses y empaque de Industrias CopAI. Tú realizas la instalación, vendes al precio sugerido (o según tu mercado) y a partir del año 2 renuevas cada unidad desde S/ 199/año o S/ 20/mes.',
  },
  {
    question: '¿Cómo obtengo la Licencia de Distribuidor gratuita durante el primer año?',
    answer:
      'La licencia profesional anual es de S/ 299 por distribuidor (no por vehículo). Puedes obtenerla GRATIS durante el primer año de dos maneras: iniciando con una compra de 5 o más dispositivos, o accediendo a nuestra promoción de lanzamiento exclusiva para los 3 primeros socios distribuidores sin mínimo de 5 equipos. Desde el segundo año todos renuevan su licencia por S/ 299 anuales.',
  },
  {
    question: '¿Cómo funcionan las renovaciones B2B para distribuidores a partir del segundo año?',
    answer:
      'Una vez cumplidos los primeros 12 meses incluidos en cada kit, puedes elegir libremente modalidad mensual o anual por vehículo activo: Personal (S/ 20/mes o S/ 199/año), Seguridad Plus (S/ 25/mes o S/ 249/año) y Empresarial (S/ 30/mes o S/ 299/año). Ambas modalidades incluyen conectividad SIM IoT y acceso a la plataforma.',
  },
  {
    question: '¿Qué sucede si un vehículo circula por zonas de provincia o carretera sin señal celular?',
    answer:
      'El posicionamiento satelital continúa operando y el terminal Teltonika guarda los puntos en su memoria interna (hasta 220,000 registros en FMC130). Al recuperar cobertura 4G, sincroniza automáticamente el recorrido completo en el historial sin perder kilometraje.',
  },
];

/**
 * Helper para WhatsApp comercial
 */
export function buildWhatsAppUrl(customMessage) {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
}

/**
 * Helper para Correo comercial
 */
export function buildMailtoUrl(subject, bodyText) {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(bodyText);
  return `mailto:${BRAND_CONFIG.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}
