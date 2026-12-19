/**
 * ============================================================================
 * CATÁLOGO COMERCIAL CENTRALIZADO — INDUSTRIAS CopAI GPS
 * ============================================================================
 * Fuente única de verdad para:
 *  - 4 Categorías comerciales (Motos, Autos/Minivanes, Empresas/Flotas, Distribuidores)
 *  - Precios públicos B2C (sin precios terminados en 9, 12 meses incluidos)
 *  - Configurador modular B2C (SOS y bloqueo remoto seguro independientes)
 *  - Arquitectura de hardware multimarca (Teltonika validado hoy)
 *  - Programa B2B en 2 modalidades (Equipo Esencial y Kit Completo)
 *  - Licencia Profesional B2B (S/ 300/año por distribuidor) y Renovaciones B2B
 *  - Servicios empresariales adicionales disponibles
 *
 * NOTA: Nunca almacenar ni exponer costos internos de adquisición ni márgenes
 * internos de Industrias CopAI en este archivo público.
 */

export const BRAND_CONFIG = {
  companyName: 'Industrias CopAI',
  productName: 'CopAI GPS',
  domain: 'gps.industriascopai.com',
  platformUrl: 'https://industriascopai.com',
  whatsappNumber: '51974342536',
  whatsappDisplay: '+51 974 342 536',
  contactEmail: 'industriascopai@gmail.com',
  location: 'Perú — Cobertura Nacional 4G',
  tagline: 'Rastreo vehicular 4G, seguridad avanzada y programa nacional de distribuidores en todo el Perú.',
  apps: {
    googlePlayStatus: 'App oficial en Google Play Store (Android)',
    iosStatus: 'Web App para iPhone & iPad (iOS)',
    webPlatformStatus: 'Consola Web Cloud 24/7',
  },
};

/**
 * Highlights comerciales clave para la página principal (Sección 11)
 */
export const HERO_COMMERCIAL_HIGHLIGHTS = [
  {
    id: 'motos',
    label: 'GPS para motos desde',
    priceText: 'S/ 550',
    sublabel: '12 meses incluidos',
    href: '#configurador-b2c',
  },
  {
    id: 'autos',
    label: 'GPS para autos y minivanes desde',
    priceText: 'S/ 750',
    sublabel: '12 meses incluidos',
    href: '#configurador-b2c',
  },
  {
    id: 'seguridad',
    label: 'Seguridad avanzada para autos desde',
    priceText: 'S/ 1,000',
    sublabel: 'Con inmovilización segura',
    href: '#planes',
  },
  {
    id: 'distribuidor',
    label: 'Conviértete en distribuidor desde',
    priceText: 'S/ 260',
    sublabel: 'por equipo · B2B Perú',
    href: '#socios',
    accent: true,
  },
];

/**
 * 2. CUATRO CATEGORÍAS COMERCIALES OFICIALES
 * Nota: Una minivan de 16 pasajeros NO se clasifica automáticamente como Empresarial;
 * pertenece a Autos y transporte de pasajeros y elige plan según funcionalidades requeridas.
 */
export const COMMERCIAL_CATEGORIES = [
  {
    id: 'motos',
    badge: 'Categoría 1 · Desde S/ 550',
    title: 'Motocicletas y Mototaxis',
    subtitle: 'Motocicletas lineales, delivery, ruta y mototaxis',
    description:
      'Soluciones compactas con 12 meses incluidos, alertas compatibles, Modo Resguardo 20 m y opción independiente de botón SOS o inmovilización segura, considerando protección ambiental contra humedad.',
    examples: [
      'Motocicletas urbanas, de ruta y delivery',
      'Mototaxis de transporte urbano',
      'Cuatrimotos y vehículos livianos',
    ],
    image: '/images/vehiculo-moto.jpg',
    startingPrice: 550,
    recommendedText: 'Moto Personal S/ 550 · Plus S/ 700 · Total S/ 800',
    specNote: 'Protección ambiental contra humedad y validación eléctrica previa',
    ctaHref: '#configurador-b2c',
    defaultConfigVehicle: 'moto',
  },
  {
    id: 'autos_transporte',
    badge: 'Categoría 2 · Desde S/ 750',
    title: 'Autos, Camionetas, Taxis, SUV y Minivanes',
    subtitle: 'Uso particular, familiar y transporte de pasajeros (incluye minivanes de 16 pasajeros)',
    description:
      'Elige exactamente las funciones que necesitas sin pagar de más: una minivan de 16 pasajeros puede operar con plan Personal, Personal SOS, Seguridad Plus o Seguridad Total según los requerimientos de seguridad.',
    examples: [
      'Autos particulares, SUVs, Pick-Up 4x4 y Taxis',
      'Minivanes de 16 pasajeros (Sprinter, Master, Hiace, H1)',
      'Cuentas familiares multi-vehículo (hasta 3 usuarios)',
    ],
    image: '/images/vehiculo-camioneta-particular.jpg',
    startingPrice: 750,
    recommendedText: 'Personal S/ 750 · Plus S/ 1,000 · Total S/ 1,100',
    specNote: '10–30V DC · Plan según funcionalidad, no por tamaño del vehículo',
    ctaHref: '#configurador-b2c',
    defaultConfigVehicle: 'auto',
  },
  {
    id: 'empresas_flotas',
    badge: 'Categoría 3 · S/ 1,300 por unidad',
    title: 'Empresas y Flotas Vehiculares',
    subtitle: 'Administración corporativa, roles, reportes y camiones 12V/24V',
    description:
      'Pensado para empresas que requieren gestión centralizada multi-flota, permisos diferenciados (Gerente, Operador y Propietario individual), botón SOS, inmovilización segura y reportes Excel/PDF con Teltonika FMC130.',
    examples: [
      'Empresas de transporte de carga y pasajeros',
      'Camiones, tráileres y maquinaria 12V / 24V',
      'Flotas con supervisión por roles y auditoría de eventos',
    ],
    image: '/images/flota-mercedes-sprinter.jpg',
    startingPrice: 1300,
    recommendedText: 'Plan Empresarial S/ 1,300 · Renovación S/ 590/año',
    specNote: 'Teltonika FMC130 · Administración empresarial y reportes',
    ctaHref: '#empresas',
    defaultConfigVehicle: 'auto',
  },
  {
    id: 'socios_distribuidores',
    badge: 'Categoría 4 · Desde S/ 260/equipo',
    title: 'Socios Distribuidores Nacionales (B2B)',
    subtitle: 'Dos modalidades flexibles: Equipo Esencial o Kit Completo',
    description:
      'Desarrolla tu propio negocio de rastreo GPS en cualquier ciudad del Perú con equipos Teltonika originales configurados, SIM IoT y 12 meses de plataforma, panel independiente y renovaciones mayoristas.',
    examples: [
      'Modalidad A: Equipo Esencial desde S/ 260 (FMC920) / S/ 320 (FMC130)',
      'Modalidad B: Kits Completos Moto, Auto y Empresarial desde S/ 330',
      'Licencia profesional S/ 300/año (1er año gratis por promo o ≥ 5 equipos)',
    ],
    image: '/images/vehiculo-camion-trailer.jpg',
    startingPrice: 260,
    recommendedText: 'Equipo Esencial S/ 260 · Kits Completos desde S/ 330',
    specNote: 'Envíos a todo el Perú · Simulador de rentabilidad incluido',
    ctaHref: '#socios',
    defaultConfigVehicle: null,
  },
];

/**
 * 3. PRECIOS PÚBLICOS B2C (CLIENTES FINALES)
 * Todos los precios iniciales incluyen: GPS, instalación estándar compatible,
 * configuración, SIM IoT y acceso a la plataforma durante los primeros 12 meses.
 */
export const B2C_AUTO_PLANS = [
  {
    id: 'auto_personal',
    code: 'personal',
    name: 'Personal',
    category: 'auto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 750,
    annualRenewal: 310,
    includesSos: false,
    includesImmobilizer: false,
    includesEnterpriseAdmin: false,
    featured: false,
    tag: 'Base esencial · Autos, SUV y Minivanes',
    summary:
      'Rastreo 4G en tiempo real, App móvil, consola web, historial preciso, geocercas / Modo Resguardo 20 m y alertas compatibles por 12 meses.',
    features: [
      'Equipo original Teltonika FMC920 4G + instalación estándar compatible',
      'Configuración, SIM IoT y plataforma web/móvil incluidos por 12 meses',
      'Rastreo en vivo, historial anti-telaraña, paradas y kilometraje',
      'Modo Resguardo 20 m individual ("¿Fuiste tú?"), Anti-Jammer RF 24/7 y Sabotaje',
      'Hasta 3 usuarios familiares independientes en cuentas particulares',
    ],
  },
  {
    id: 'auto_personal_sos',
    code: 'personal_sos',
    name: 'Personal SOS',
    category: 'auto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 850,
    annualRenewal: 350,
    includesSos: true,
    includesImmobilizer: false,
    includesEnterpriseAdmin: false,
    featured: false,
    tag: 'Auxilio prioritario · Sin bloqueo remoto',
    summary:
      'Todas las funciones del plan Personal más pulsador físico SOS oculto en cabina con sirena prioritaria de emergencia.',
    features: [
      'Todo lo incluido en el plan Personal (12 meses completos)',
      'Botón físico SOS instalado discretamente en cabina (validado según modelo)',
      'Alerta prioritaria con sirena fuerte y ubicación exacta en vivo',
      'Ideal para taxis, minivanes de pasajeros y vehículos familiares',
    ],
  },
  {
    id: 'auto_seguridad_plus',
    code: 'seguridad_plus',
    name: 'Seguridad Plus',
    category: 'auto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 1000,
    annualRenewal: 490,
    includesSos: false,
    includesImmobilizer: true,
    includesEnterpriseAdmin: false,
    featured: true,
    highlightBadge: 'Seguridad Avanzada',
    tag: 'Inmovilización segura · Sin botón SOS',
    summary:
      'Todas las funciones del plan Personal más bloqueo remoto como inmovilización segura del vehículo desde tu celular.',
    features: [
      'Todo lo incluido en el plan Personal (12 meses completos)',
      'Inmovilización remota segura con contraseña y validación vial ≤ 20 km/h',
      'Relé automotriz seguro, zócalo y diodo de protección instalados',
      'Sujeto a compatibilidad eléctrica y validación técnica del vehículo',
    ],
  },
  {
    id: 'auto_seguridad_total',
    code: 'seguridad_total',
    name: 'Seguridad Total',
    category: 'auto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 1100,
    annualRenewal: 530,
    includesSos: true,
    includesImmobilizer: true,
    includesEnterpriseAdmin: false,
    featured: false,
    highlightBadge: 'Máxima Protección Personal',
    tag: 'Botón SOS + Inmovilización segura',
    summary:
      'Protección completa para autos, camionetas, taxis y minivanes: combina Personal, Botón SOS e inmovilización remota segura.',
    features: [
      'Todo lo incluido en Seguridad Plus (inmovilización segura + 12 meses)',
      'Botón físico SOS oculto en cabina con alerta prioritaria de sirena',
      'Auditoría completa de alertas y comandos de bloqueo/desbloqueo',
      'Compatible con autos, camionetas 4x4, taxis y minivanes de pasajeros',
    ],
  },
  {
    id: 'empresarial',
    code: 'empresarial',
    name: 'Empresarial',
    category: 'empresa',
    hardwareModel: 'Teltonika FMC130',
    initialPrice: 1300,
    annualRenewal: 590,
    includesSos: true,
    includesImmobilizer: true,
    includesEnterpriseAdmin: true,
    featured: false,
    highlightBadge: 'Gestión de Flotas · FMC130',
    tag: 'Empresas, Flotas y Proyectos 12V/24V',
    summary:
      'Se diferencia de Seguridad Total por incorporar hardware industrial FMC130 y administración empresarial con roles, permisos y reportes consolidados.',
    features: [
      'Terminal industrial Teltonika FMC130 4G (12 pines · 10–30V DC nativo)',
      'Incluye rastreo 4G, botón SOS físico e inmovilización remota segura',
      'Administración empresarial: roles Gerente, Operador y Propietario individual',
      'Panel multi-flota, auditoría de atención de alertas y reportes Excel / PDF',
      'Memoria interna offline (hasta 220,000 registros) para rutas en carretera',
    ],
  },
];

export const B2C_MOTO_PLANS = [
  {
    id: 'moto_personal',
    code: 'moto_personal',
    name: 'Moto Personal',
    category: 'moto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 550,
    annualRenewal: 300,
    includesSos: false,
    includesImmobilizer: false,
    featured: false,
    tag: 'Entrada inteligente · Motos y Mototaxis',
    summary:
      'Rastreo satelital 4G compacto con detección de caídas, Modo Resguardo 20 m, sabotaje de batería y 12 meses de servicio.',
    features: [
      'GPS 4G compacto + instalación estándar considerando protección contra humedad',
      'Configuración, SIM IoT y plataforma web/móvil durante los primeros 12 meses',
      'Detección calibrada de caídas/impactos y alerta por corte de batería',
      'Modo Resguardo 20 m contra levante o remolque no autorizado',
    ],
  },
  {
    id: 'moto_personal_sos',
    code: 'moto_personal_sos',
    name: 'Moto Personal SOS',
    category: 'moto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 650,
    annualRenewal: 340,
    includesSos: true,
    includesImmobilizer: false,
    featured: false,
    tag: 'Auxilio inmediato en ruta',
    summary:
      'Todas las funciones de Moto Personal más botón SOS discreto (validado según modelo de equipo y motocicleta).',
    features: [
      'Todo lo incluido en Moto Personal (12 meses completos)',
      'Pulsador físico SOS con alerta de sirena prioritaria y ubicación exacta',
      'Instalación discreta protegida frente a humedad y vibración',
    ],
  },
  {
    id: 'moto_seguridad_plus',
    code: 'moto_seguridad_plus',
    name: 'Moto Seguridad Plus',
    category: 'moto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 700,
    annualRenewal: 350,
    includesSos: false,
    includesImmobilizer: true,
    featured: true,
    highlightBadge: 'Más Elegido en Motos',
    tag: 'Con inmovilización segura',
    summary:
      'Todas las funciones de Moto Personal más bloqueo remoto como inmovilización segura para evitar arranques no autorizados.',
    features: [
      'Todo lo incluido en Moto Personal (12 meses completos)',
      'Inmovilización remota segura desde celular (clave + regla ≤ 20 km/h)',
      'Relé, zócalo y diodo instalados según compatibilidad eléctrica de la moto',
    ],
  },
  {
    id: 'moto_seguridad_total',
    code: 'moto_seguridad_total',
    name: 'Moto Seguridad Total',
    category: 'moto',
    hardwareModel: 'Teltonika FMC920',
    initialPrice: 800,
    annualRenewal: 390,
    includesSos: true,
    includesImmobilizer: true,
    featured: false,
    highlightBadge: 'Protección Completa Moto',
    tag: 'Botón SOS + Inmovilización segura',
    summary:
      'Máxima cobertura para motocicletas y mototaxis: rastreo 4G, botón SOS e inmovilización remota segura con 12 meses incluidos.',
    features: [
      'Todo lo incluido en Moto Seguridad Plus (12 meses completos)',
      'Pulsador físico SOS + inmovilización segura con validación técnica previa',
      'Protección ambiental contra humedad, detección de caídas y Modo Resguardo',
    ],
  },
];

/**
 * 4. PARÁMETROS DEL CONFIGURADOR MODULAR B2C
 */
export const B2C_CONFIGURATOR_RULES = {
  auto: {
    label: 'Autos, Camionetas, Taxis, SUV y Minivanes',
    shortLabel: 'Autos y Transporte',
    hardwareModel: 'Teltonika FMC920',
    baseInitialPrice: 750,
    baseAnnualRenewal: 310,
    sosInitialAddon: 100,
    sosAnnualAddon: 40,
    immobilizerInitialAddon: 250,
    immobilizerAnnualAddon: 180,
    enterprisePlan: {
      name: 'Empresarial',
      hardwareModel: 'Teltonika FMC130',
      initialPrice: 1300,
      annualRenewal: 590,
    },
    subtypes: [
      'Auto / Sedán / Hatchback',
      'Camioneta Pick-Up / SUV',
      'Minivan 16 pasajeros (Sprinter / Master / Hiace)',
      'Taxi / Transporte de pasajeros',
      'Vehículo de flota / Camión 24V',
    ],
  },
  moto: {
    label: 'Motocicletas y Mototaxis',
    shortLabel: 'Motocicletas',
    hardwareModel: 'Teltonika FMC920',
    baseInitialPrice: 550,
    baseAnnualRenewal: 300,
    sosInitialAddon: 100,
    sosAnnualAddon: 40,
    immobilizerInitialAddon: 150,
    immobilizerAnnualAddon: 50,
    subtypes: [
      'Motocicleta lineal urbana / ruta',
      'Motocicleta delivery / mensajería',
      'Mototaxi',
      'Cuatrimoto / vehículo compacto',
    ],
  },
};

/**
 * 5. ARQUITECTURA DE CATÁLOGO MULTIMARCA (Solo modelos validados publicados)
 */
export const HARDWARE_BRANDS = [
  {
    id: 'teltonika',
    name: 'Teltonika Telematics',
    origin: 'Fabricado en Europa (Lituania)',
    status: 'validated',
    isPrimary: true,
    description:
      'Fabricante europeo líder mundial en telemetría vehicular. Todos los modelos publicados cuentan con integración, conectividad 4G y validación técnica completa en CopAI GPS.',
    models: [
      {
        id: 'fmc920',
        brandId: 'teltonika',
        validationStatus: 'validated',
        badge: 'Planes Personal, SOS, Plus y Total',
        modelTitle: 'Teltonika FMC920 4G',
        referenceCode: 'Terminal Europeo 4G LTE · 5 Pines',
        origin: 'Fabricado en Europa (Lituania)',
        image: '/images/fmc920-copai.jpg',
        supportedCategories: ['auto', 'moto'],
        supportedCapabilities: { sos: true, safeImmobilizer: true },
        environmentalNote:
          'En motocicletas y mototaxis la instalación considera protección adicional contra humedad, polvo y condiciones ambientales.',
        idealFor: 'Autos, camionetas, taxis, SUV, minivanes y motocicletas (según compatibilidad y validación técnica)',
        highlights: [
          { label: 'Conectividad', value: '4G LTE Cat 1 + SIM IoT Multioperador Nacional' },
          { label: 'Rango Eléctrico', value: '10 – 30 V DC (Compatible 12V y 24V)' },
          { label: 'Funciones Validadas', value: 'Rastreo, Resguardo 20 m, SOS e Inmovilización segura' },
          { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh integrada (alerta sabotaje)' },
          { label: 'Dimensiones', value: '79 × 43 × 12 mm (Ultradelgado)' },
          { label: 'Seguridad Activa', value: 'Ignición, Remolque, Choque/Caída y Anti-Jammer RF 24/7' },
        ],
      },
      {
        id: 'fmc130',
        brandId: 'teltonika',
        validationStatus: 'validated',
        badge: 'Empresarial y Proyectos con Expansión',
        modelTitle: 'Teltonika FMC130 4G',
        referenceCode: 'Terminal Industrial 4G LTE · 12 Pines',
        origin: 'Fabricado en Europa (Lituania)',
        image: '/images/fmc130-copai.jpg',
        supportedCategories: ['auto', 'empresa'],
        supportedCapabilities: { sos: true, safeImmobilizer: true },
        environmentalNote:
          'Arquitectura industrial de 12 pines preparada para flotas exigentes, sistemas 12V/24V y proyectos con mayores necesidades de expansión.',
        idealFor: 'Empresas de transporte, flotas corporativas, camiones 24V y proyectos que requieran expansión',
        highlights: [
          { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0' },
          { label: 'Rango Eléctrico', value: '10 – 30 V DC industrial (12V y 24V nativo)' },
          { label: 'Entradas / Salidas', value: '12 Pines: Ignición + SOS dedicado + DOUT1 + expansión' },
          { label: 'Seguridad Activa', value: 'Anti-Jammer RF 24/7, Choque calibrado, Remolque y Sabotaje' },
          { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh con aviso inmediato de corte' },
          { label: 'Memoria Offline', value: 'Hasta 220,000 registros históricos en zonas sin señal' },
        ],
      },
    ],
  },
];

export const VALIDATED_HARDWARE_MODELS = HARDWARE_BRANDS.flatMap((brand) =>
  brand.models.filter((m) => m.validationStatus === 'validated')
);

/**
 * 6, 7, 8 y 9. PROGRAMA DE SOCIOS DISTRIBUIDORES B2B
 */
export const DISTRIBUTOR_PROGRAM = {
  badge: 'Programa Nacional de Socios Distribuidores B2B',
  title: 'Distribuye CopAI GPS en tu región desde S/ 260 por equipo.',
  subtitle:
    'Dos modalidades diseñadas para adaptarse a tu taller o empresa: adquiere solo el Equipo Esencial si ya manejas tus propios materiales, o el Kit Completo listo para instalar con accesorios compatibles.',
  defaultShippingReference: 15,
  license: {
    annualPrice: 300,
    freeMinUnits: 5,
    launchPromoSlots: 3,
    scopeDescription:
      'Habilita el acceso al panel independiente de distribuidores, gestión de clientes, stock de dispositivos y control de renovaciones.',
    billingNote:
      'La licencia profesional de S/ 300 anuales se cobra por distribuidor, no por vehículo. Es independiente de las renovaciones individuales de cada unidad.',
    renewalNote:
      'Desde el segundo año, todos los distribuidores renuevan su licencia profesional por S/ 300 anuales.',
  },
  essentialMode: {
    id: 'esencial',
    title: 'Modalidad A: Equipo Esencial',
    subtitle: 'Orientado a distribuidores e instaladores que disponen de sus propios materiales.',
    includes: [
      'GPS Teltonika original',
      'SIM IoT activada',
      'Configuración técnica y registro en plataforma',
      'Acceso a plataforma y conectividad durante los primeros 12 meses',
    ],
    excludes:
      'No incluye accesorios adicionales de instalación, relés, botones SOS, mano de obra ni envío.',
    warningCalculator:
      'Advertencia (Modalidad Equipo Esencial): Esta estimación NO incluye los accesorios de instalación (relés, zócalos, diodos, botones SOS, cables, fusibles) ni mano de obra necesarios para entregar un servicio instalado al cliente final.',
    products: [
      {
        id: 'ess_fmc920',
        name: 'Teltonika FMC920',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 260,
        compatiblePlanIds: [
          'auto_personal',
          'auto_sos',
          'auto_plus',
          'auto_total',
          'moto_personal',
          'moto_sos',
          'moto_plus',
          'moto_total',
        ],
        defaultTargetPlanId: 'auto_personal',
        description: 'Compatible con planes Moto y Auto (Personal, SOS, Plus y Total según accesorios propios y validación).',
      },
      {
        id: 'ess_fmc130',
        name: 'Teltonika FMC130',
        hardwareModel: 'Teltonika FMC130',
        distributorPrice: 320,
        compatiblePlanIds: ['empresarial', 'auto_total', 'auto_plus', 'auto_sos', 'auto_personal'],
        defaultTargetPlanId: 'empresarial',
        description: 'Hardware industrial de 12 pines para proyectos empresariales y flotas 12V/24V.',
      },
    ],
  },
  kitMode: {
    id: 'kit',
    title: 'Modalidad B: Kit Completo',
    subtitle: 'Incluye el equipo esencial más los accesorios correspondientes a cada modalidad.',
    logisticsNote:
      'Los materiales concretos se ajustan al vehículo y a la compatibilidad técnica. El distribuidor realiza la instalación. El envío se cotiza por separado.',
    accessoryTiers: [
      { tier: 'Personal', detail: 'Materiales de alimentación y protección eléctrica compatibles.' },
      { tier: 'SOS', detail: 'Materiales del Personal más pulsador SOS y accesorios correspondientes.' },
      { tier: 'Plus', detail: 'Materiales del Personal más relé, zócalo y diodo de protección.' },
      { tier: 'Total', detail: 'Materiales del Personal más sistema SOS y accesorios de inmovilización.' },
      { tier: 'Empresarial', detail: 'Teltonika FMC130 y accesorios de seguridad correspondientes.' },
    ],
    products: [
      {
        id: 'moto_personal',
        group: 'moto',
        name: 'Moto Personal',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 360,
        suggestedPublicPrice: 550,
        renewalMonthlyB2B: 15,
        renewalAnnualB2B: 150,
        renewalAnnualPublic: 300,
        accessoriesSummary: 'Equipo esencial + alimentación y protección eléctrica compatible',
      },
      {
        id: 'moto_sos',
        group: 'moto',
        name: 'Moto SOS',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 400,
        suggestedPublicPrice: 650,
        renewalMonthlyB2B: 17,
        renewalAnnualB2B: 170,
        renewalAnnualPublic: 340,
        accessoriesSummary: 'Materiales Personal + pulsador SOS y accesorios',
      },
      {
        id: 'moto_plus',
        group: 'moto',
        name: 'Moto Plus',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 420,
        suggestedPublicPrice: 700,
        renewalMonthlyB2B: 20,
        renewalAnnualB2B: 180,
        renewalAnnualPublic: 350,
        accessoriesSummary: 'Materiales Personal + relé, zócalo y diodo de protección',
      },
      {
        id: 'moto_total',
        group: 'moto',
        name: 'Moto Total',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 460,
        suggestedPublicPrice: 800,
        renewalMonthlyB2B: 22,
        renewalAnnualB2B: 200,
        renewalAnnualPublic: 390,
        accessoriesSummary: 'Materiales Personal + sistema SOS + accesorios de inmovilización',
      },
      {
        id: 'auto_personal',
        group: 'auto',
        name: 'Auto Personal',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 330,
        suggestedPublicPrice: 750,
        renewalMonthlyB2B: 15,
        renewalAnnualB2B: 150,
        renewalAnnualPublic: 310,
        accessoriesSummary: 'Equipo esencial + alimentación y protección eléctrica compatible',
      },
      {
        id: 'auto_sos',
        group: 'auto',
        name: 'Auto SOS',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 370,
        suggestedPublicPrice: 850,
        renewalMonthlyB2B: 17,
        renewalAnnualB2B: 170,
        renewalAnnualPublic: 350,
        accessoriesSummary: 'Materiales Personal + pulsador SOS y accesorios',
      },
      {
        id: 'auto_plus',
        group: 'auto',
        name: 'Auto Plus',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 430,
        suggestedPublicPrice: 1000,
        renewalMonthlyB2B: 25,
        renewalAnnualB2B: 250,
        renewalAnnualPublic: 490,
        accessoriesSummary: 'Materiales Personal + relé, zócalo y diodo de protección',
      },
      {
        id: 'auto_total',
        group: 'auto',
        name: 'Auto Total',
        hardwareModel: 'Teltonika FMC920',
        distributorPrice: 470,
        suggestedPublicPrice: 1100,
        renewalMonthlyB2B: 27,
        renewalAnnualB2B: 270,
        renewalAnnualPublic: 530,
        accessoriesSummary: 'Materiales Personal + sistema SOS + accesorios de inmovilización',
      },
      {
        id: 'empresarial',
        group: 'empresa',
        name: 'Empresarial',
        hardwareModel: 'Teltonika FMC130',
        distributorPrice: 550,
        suggestedPublicPrice: 1300,
        renewalMonthlyB2B: 30,
        renewalAnnualB2B: 300,
        renewalAnnualPublic: 590,
        accessoriesSummary: 'Teltonika FMC130 + accesorios de seguridad SOS e inmovilización',
      },
    ],
  },
  benefits: [
    {
      title: 'Panel Privado con tu Identidad',
      description:
        'Gestiona clientes, asigna dispositivos desde tu stock y controla renovaciones con total independencia operativa.',
    },
    {
      title: 'Dos Modalidades de Compra',
      description:
        'Compra Equipo Esencial desde S/ 260 si cuentas con materiales propios, o Kit Completo listo para instalar.',
    },
    {
      title: '12 Meses Incluidos en Cada Equipo',
      description:
        'Cada unidad se entrega activada con SIM IoT y plataforma durante el primer año; las renovaciones empiezan al año 2.',
    },
    {
      title: 'Renovación Flexible (Mensual o Anual)',
      description:
        'A partir del segundo año eliges modalidad mensual o anual por vehículo (alternativas, no acumulativas).',
    },
  ],
};

/**
 * 10. SERVICIOS EMPRESARIALES ADICIONALES (Solo módulos disponibles — sin precios terminados en 9)
 */
export const ENTERPRISE_ADDON_SERVICES = [
  {
    id: 'gestion-flotas',
    badge: 'Mensual por Empresa',
    title: 'Gestión Avanzada de Flotas',
    priceValue: 100,
    priceLabel: 'S/ 100',
    priceUnit: '/ mes por empresa',
    description:
      'Acompañamiento operativo para empresas con flotas activas: configuración de límites de velocidad, soporte prioritario y revisión de reportes consolidados.',
    highlights: [
      'Acompañamiento en paneles con roles Gerente, Operador y Propietario',
      'Políticas de alertas y control de exceso de velocidad por empresa',
      'Soporte técnico prioritario sobre unidades operativas',
    ],
  },
  {
    id: 'personalizacion-corporativa',
    badge: 'Implementación Única',
    title: 'Personalización Corporativa Avanzada',
    priceValue: 300,
    priceLabel: 'S/ 300',
    priceUnit: 'pago único',
    description:
      'Despliegue de plataforma con subdominio propio (tuempresa.industriascopai.com), logotipo corporativo, colores de marca e ícono instalable en iOS y Android.',
    highlights: [
      'Subdominio corporativo dedicado bajo industriascopai.com',
      'Identidad visual propia y Web App instalable con logo de tu empresa',
      'Estructura inicial de cuentas y permisos de monitoreo',
    ],
  },
  {
    id: 'capacitacion',
    badge: 'Equipo Operativo y Técnico',
    title: 'Capacitación Especializada',
    priceValue: 200,
    priceLabel: 'Desde S/ 200',
    priceUnit: 'por sesión',
    description:
      'Entrenamiento práctico para gerentes, operadores de monitoreo o técnicos instaladores sobre uso de plataforma, protocolos de alertas e instalación segura.',
    highlights: [
      'Operación de consola web, historial de rutas y reportes Excel/PDF',
      'Protocolo de inmovilización segura y gestión de Modo Resguardo',
      'Buenas prácticas de compatibilidad eléctrica 12V / 24V',
    ],
  },
  {
    id: 'integraciones-api',
    badge: 'Proyecto a Medida',
    title: 'Integraciones API',
    priceValue: null,
    priceLabel: 'Previa cotización',
    priceUnit: 'según alcance técnico',
    description:
      'Evaluación técnica y desarrollo a medida para enlazar datos de ubicación o eventos de tu flota con sistemas internos o ERP de tu empresa.',
    highlights: [
      'Definición de alcance, seguridad y endpoints requeridos',
      'Cotización formal según complejidad y volumen',
      'Validación en ambiente de pruebas antes de producción',
    ],
  },
];

/**
 * 6 Capas de Seguridad Activa Reales en CopAI GPS
 */
export const SECURITY_LAYERS = [
  {
    id: 'motor',
    badge: 'Inmovilización Segura',
    title: 'Bloqueo Remoto como Inmovilización Segura',
    accent: 'emerald',
    description:
      'Diseñado como inmovilización segura del vehículo (nunca apagado indiscriminado en circulación): requiere contraseña y valida velocidad ≤ 20 km/h, sujeto a compatibilidad eléctrica y validación técnica.',
    includedIn: 'Planes Seguridad Plus, Total y Empresarial',
  },
  {
    id: 'jammer',
    badge: 'Hardware 24/7',
    title: 'Detección Anti-Jammer RF 24/7',
    accent: 'violet',
    description:
      'Vigilancia por hardware Teltonika activa las 24 horas para detectar interferencia RF real de inhibidores de señal, sin falsas alarmas por sueño o estacionamiento techado.',
    includedIn: 'Incluido 24/7 en todos los planes',
  },
  {
    id: 'resguardo',
    badge: 'Escudo Persistente',
    title: 'Modo Resguardo 20 m ("¿Fuiste tú?")',
    accent: 'indigo',
    description:
      'Escudo individual por vehículo que permanece activo los días que decidas. Si encienden el motor pregunta "¿Fuiste tú?"; si lo desplazan o remolcan > 20 m, notifica al instante.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'choque',
    badge: 'Acelerómetro Europeo',
    title: 'Detección de Choques y Caídas',
    accent: 'fuchsia',
    description:
      'Acelerómetro calibrado para impactos reales o caídas en motocicleta, enviando aviso con ubicación exacta y velocidad registrada.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'sabotaje',
    badge: 'Batería Interna Li-Ion',
    title: 'Alerta de Sabotaje de Batería',
    accent: 'orange',
    description:
      'La batería interna de respaldo detecta corte o desconexión de la batería principal de 12V o 24V y envía notificación prioritaria a tus dispositivos.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'panico',
    badge: 'SOS + Control Vial',
    title: 'Botón Físico SOS y Control de Velocidad',
    accent: 'red',
    description:
      'Botón físico SOS oculto con alerta de sirena de máxima prioridad (planes SOS, Total y Empresarial, validado por modelo) más avisos de exceso de velocidad sin spam.',
    includedIn: 'Velocidad en todos · SOS en planes SOS/Total/Emp.',
  },
];

/**
 * Capacidades reales implementadas en la plataforma CopAI GPS
 */
export const PLATFORM_CAPABILITIES = [
  {
    title: 'Inmovilización Remota Segura',
    description:
      'Control de bloqueo y desbloqueo protegido con contraseña y regla vial ≤ 20 km/h, sujeto a compatibilidad eléctrica y validación de instalación.',
  },
  {
    title: 'Modo Resguardo 20 m + Anti-Jammer RF',
    description:
      'Escudo individual por vehículo con aviso persistente "¿Fuiste tú?" al encender el motor, detección de remolque y vigilancia RF 24/7.',
  },
  {
    title: 'Alertas Inteligentes Diferenciadas',
    description:
      'Sirena fuerte reservada para emergencias SOS y tonos suaves para sabotaje, choque, resguardo y velocidad en Android, iPhone (iOS) y Web.',
  },
  {
    title: 'Historial Preciso sin Telarañas',
    description:
      'Coordenadas de doble precisión (64 bits) y filtro anti-rebote bajo techo, con reproductor de recorrido, paradas y horas reales de motor.',
  },
  {
    title: 'Roles Empresariales y Acceso Familiar',
    description:
      'En empresas: Gerente, Operador y Propietario individual (ve únicamente sus propias unidades). En particulares: hasta 3 familiares independientes.',
  },
  {
    title: 'Reportes Consolidados Excel y PDF',
    description:
      'Descarga kilometraje exacto, horas de motor encendido, velocidad máxima y desglose completo de eventos por vehículo o flota.',
  },
];

/**
 * Preguntas frecuentes (FAQ) 100% alineadas con las tarifas vigentes
 */
export const FAQ_ITEMS = [
  {
    question: '¿Una minivan de 16 pasajeros debe contratar obligatoriamente el Plan Empresarial?',
    answer:
      'No. En Industrias CopAI no clasificamos una minivan de 16 pasajeros automáticamente como cliente empresarial. Puedes elegir Personal (S/ 750), Personal SOS (S/ 850), Seguridad Plus (S/ 1,000) o Seguridad Total (S/ 1,100) según las funcionalidades que necesites. El Plan Empresarial (S/ 1,300 con FMC130) es ideal cuando requieres administración multi-flota, roles de usuarios y reportes corporativos.',
  },
  {
    question: '¿Puedo contratar Botón SOS sin bloqueo remoto, o bloqueo remoto sin SOS?',
    answer:
      'Sí. En nuestro configurador B2C ambas funciones son 100% independientes tanto en autos como en motocicletas: puedes elegir Personal (base), Personal SOS (solo SOS), Seguridad Plus (solo inmovilización segura) o Seguridad Total (ambos).',
  },
  {
    question: '¿El bloqueo remoto apaga el motor mientras el vehículo circula en carretera?',
    answer:
      'No. Presentamos e implementamos el bloqueo remoto como una función de inmovilización segura del vehículo, nunca como apagado indiscriminado en circulación. Requiere contraseña personal, bloquea la ejecución por encima de 20 km/h y está sujeta a compatibilidad eléctrica y validación técnica previa.',
  },
  {
    question: '¿Qué diferencia hay entre Modalidad A (Equipo Esencial) y Modalidad B (Kit Completo) para distribuidores?',
    answer:
      'Equipo Esencial (FMC920 S/ 260 o FMC130 S/ 320) incluye GPS Teltonika original, SIM IoT activada, configuración, registro y 12 meses de plataforma, sin accesorios de instalación (ideal si cuentas con tus propios materiales). Kit Completo (desde S/ 330 en autos y S/ 360 en motos) suma los accesorios correspondientes a cada plan (alimentación/protección, SOS y/o relé-zócalo-diodo). En ambas modalidades el distribuidor instala y el envío se cotiza aparte.',
  },
  {
    question: '¿Cómo funciona la Licencia Profesional B2B de S/ 300 anuales?',
    answer:
      'La licencia profesional de S/ 300 anuales se cobra por distribuidor (no por vehículo) y habilita el panel de distribuidores, gestión de clientes, dispositivos y renovaciones. Es GRATIS durante el primer año para los 3 primeros distribuidores registrados y aprobados, o al realizar una compra inicial de 5 equipos o más. Desde el segundo año todos renuevan su licencia por S/ 300 anuales.',
  },
  {
    question: '¿Qué consideraciones aplican en la instalación para motocicletas y mototaxis?',
    answer:
      'Todos los planes de moto (desde S/ 550 con 12 meses incluidos) contemplan instalación discreta, validación eléctrica previa y protección frente a humedad y condiciones ambientales, además de validación previa de funciones SOS e inmovilización según modelo.',
  },
];

export function buildWhatsAppUrl(customMessage) {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject, bodyText) {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(bodyText);
  return `mailto:${BRAND_CONFIG.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}
