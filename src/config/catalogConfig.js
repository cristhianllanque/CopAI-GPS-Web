/**
 * ============================================================================
 * CATÁLOGO COMERCIAL Y CONFIGURACIÓN DE PRECIOS — INDUSTRIAS COPAI GPS
 * ============================================================================
 * Archivo centralizado para editar precios, planes, categorías de vehículos,
 * capas de seguridad activa, programa de Socios Distribuidores (B2B) y FAQ.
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
  tagline: 'Ingeniería GPS europea 4G con Apagado de Motor y 6 capas de seguridad activa.',
  subTagline:
    'Apagado y Bloqueo Remoto de Motor desde tu celular, Anti-Jammer 24/7 automático, Modo Resguardo 20 m individual, Detección de Choques/Caídas, Sabotaje de Batería y Botón SOS. Para autos, camionetas, motos, minivanes, camiones y flotas.',
  apps: {
    googlePlayStatus: 'Disponible en Google Play Store',
    iosStatus: 'Web App Nativa para iPhone & iPad (iOS)',
    webPlatformStatus: 'Consola Web Cloud en industriascopai.com',
  },
};

export const SOS_EXTRA_PRICE = 79;

/**
 * 6 Capas de Seguridad Activa (Diferenciador exclusivo CopAI GPS)
 */
export const SECURITY_LAYERS = [
  {
    id: 'motor',
    badge: 'Nuevo · Control Total',
    title: 'Apagado y Bloqueo Remoto de Motor',
    accent: 'emerald',
    description:
      'Apaga o bloquea el motor desde tu celular con tu contraseña y protección vial inteligente (solo ejecuta a ≤ 20 km/h). Funciona por GPRS sin gastar SMS y con relé automotriz seguro NC que jamás apaga el auto solo.',
    includedIn: 'Planes Seguridad Plus y Empresarial',
  },
  {
    id: 'jammer',
    badge: 'Vigilancia 24/7',
    title: 'Blindaje Anti-Jammer RF Automático',
    accent: 'violet',
    description:
      'Siempre activo las 24 horas del día sin tocar ningún botón. Si delincuentes intentan bloquear la señal GPS/celular con un inhibidor (Jammer), dispara una alerta prioritaria inmediata a tu cuenta.',
    includedIn: 'Incluido 24/7 en todos los planes',
  },
  {
    id: 'resguardo',
    badge: 'Exclusivo CopAI',
    title: 'Modo Resguardo 20 m Individual',
    accent: 'indigo',
    description:
      'Activa tu escudo privado por cada vehículo al estacionar. Si encienden el motor te pregunta "¿Fuiste tú?"; si lo remolcan o mueven más de 20 metros (incluso con batería desconectada), dispara alarma al instante.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'choque',
    badge: 'Protección Familiar',
    title: 'Detección de Choque y Caídas',
    accent: 'fuchsia',
    description:
      'Acelerómetro europeo calibrado para detectar impactos reales o caídas en moto (sin falsas alarmas por baches), avisando al instante a tus familiares con dirección exacta y velocidad al impacto.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'sabotaje',
    badge: 'Respaldo Interno',
    title: 'Alerta de Sabotaje de Batería',
    accent: 'orange',
    description:
      'Su batería Li-Ion integrada detecta al instante cualquier desconexión o corte de energía de 12V/24V, enviando alerta crítica con sirena incluso con el celular bloqueado o la app cerrada.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'panico',
    badge: 'SOS + Control Vial',
    title: 'Botón Físico SOS y Velocidad sin Spam',
    accent: 'red',
    description:
      'Pulsador físico oculto en cabina para auxilio silencioso con sirena (opcional +S/ 79 o incluido en Empresarial), más avisos inteligentes de exceso de velocidad con enfriamiento automático sin saturar tu teléfono.',
    includedIn: 'Velocidad en todos · SOS opcional / incluido',
  },
];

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
      'Protección completa para tu camioneta o auto particular. Apaga o bloquea el motor desde tu celular, activa el Modo Resguardo individual de 20 m al estacionar y cuenta con vigilancia Anti-Jammer 24/7 y alertas de choque o sabotaje.',
    examples: ['Camionetas Pick-Up (Hilux, Amarok, Frontier, L200)', 'SUVs y Crossovers', 'Autos Sedán, Hatchback y Taxis'],
    image: '/images/vehiculo-camioneta-particular.jpg',
    recommendedPlan: 'Personal (S/ 799) o Seguridad Plus con Corte de Motor (S/ 969)',
    voltageSpec: 'Sistema 12V DC con batería interna de respaldo',
  },
  {
    id: 'multifamiliar',
    badge: 'Hasta 3 Usuarios por Cuenta',
    title: 'Multi-Vehículo Familiar',
    subtitle: '2 o más vehículos particulares en una sola cuenta familiar',
    description:
      'Agrupa varios vehículos particulares bajo una misma cuenta y habilita hasta 3 usuarios familiares totalmente independientes (cada uno controla su propio Modo Resguardo por vehículo sin interferir con los demás).',
    examples: ['2 o más vehículos de la familia en un solo mapa', 'Hasta 3 accesos independientes (Padres e Hijos)', 'Apagado de motor protegido con contraseña personal'],
    image: '/images/vehiculo-multifamiliar.jpg',
    recommendedPlan: 'CopAI GPS Personal (S/ 799) o Seguridad Plus (S/ 969)',
    voltageSpec: 'Gestión unificada sin costo corporativo adicional',
  },
  {
    id: 'minivanes',
    badge: 'Transporte de Pasajeros',
    title: 'Minivanes, Sprinter y Transporte Turístico',
    subtitle: 'Mercedes-Benz Sprinter, Renault Master, H1 y Flotas Interprovinciales',
    description:
      'Pensado para transporte de pasajeros, turismo y personal en ciudad y carretera. Corte de motor seguro, Botón Físico SOS en cabina, control de velocidad inteligente, historial de rutas y reportes en Excel y PDF.',
    examples: ['Mercedes-Benz Sprinter', 'Renault Master / Kangoo', 'Hyundai H1, Toyota Hiace, Volkswagen Crafter'],
    image: '/images/flota-mercedes-sprinter.jpg',
    recommendedPlan: 'Seguridad Plus (S/ 969) o Empresarial (S/ 1,169)',
    voltageSpec: 'Cobertura nacional 4G + Memoria interna en zonas sin señal',
  },
  {
    id: 'camiones',
    badge: '12V y 24V Nativo',
    title: 'Camiones, Tráileres y Carga Pesada',
    subtitle: 'Tractocamiones, Furgones, Volquetes y Operaciones Mineras',
    description:
      'Terminales europeos de grado industrial que soportan nativamente 10V a 30V DC (12V y 24V) sin reductores riesgosos. Calibrados para carretera, altura y trocha minera con Anti-Jammer 24/7, Botón SOS, corte de motor y reportes gerenciales.',
    examples: ['Camiones y Tractocamiones 24V', 'Camionetas y volquetes de ruta minera', 'Furgones de Reparto y Maquinaria'],
    image: '/images/vehiculo-camion-trailer.jpg',
    recommendedPlan: 'CopAI GPS Empresarial / Flotas (S/ 1,169)',
    voltageSpec: 'Rango eléctrico industrial 10 – 30V DC (12V / 24V)',
  },
  {
    id: 'motos',
    badge: 'Ultracompacto + Anticaída',
    title: 'Motos y Vehículos Compactos',
    subtitle: 'Motocicletas Personales, Delivery y Unidades Lineales',
    description:
      'Con solo 12 mm de espesor se oculta fácilmente en cualquier moto. Soporta bloqueo de motor remoto, Modo Resguardo contra levante o remolque, y detección automática de caídas con aviso inmediato a tus familiares.',
    examples: ['Motocicletas urbanas y de ruta', 'Flotas de mensajería y reparto', 'Cuatrimotos y vehículos compactos'],
    image: '/images/vehiculo-moto.jpg',
    recommendedPlan: 'Personal (S/ 799) o Seguridad Plus con Bloqueo de Motor (S/ 969)',
    voltageSpec: 'Ultradelgado (79 × 43 × 12 mm) + sensor de inclinación y caída',
  },
];

/**
 * Planes comerciales oficiales con precios competitivos en Soles (PEN)
 * Estrategia comercial optimizada:
 * - Personal (S/ 799): Entrada inteligente 4G (FMC920, sin corte de motor ni SOS)
 * - Seguridad Plus (S/ 969): Plan estrella con Apagado/Bloqueo Remoto de Motor (FMC920 + Relé NC)
 * - Empresarial (S/ 1,169): Terminal Industrial FMC130 + Corte de Motor + Botón SOS + Multi-flota
 */
export const PRICING_PLANS = [
  {
    id: 'personal',
    name: 'CopAI GPS Personal',
    shortName: 'Personal',
    hardwareCode: 'Terminal Europeo 4G Compact (FMC920)',
    tag: 'Ideal para Autos, Motos y Familias',
    featured: false,
    highlightBadge: null,
    includesEngineCut: false,
    includesSosButton: false,
    description:
      'Rastreo satelital 4G de precisión europea con Anti-Jammer 24/7, Modo Resguardo individual, detección de choques/caídas y sabotaje de batería. Sin corte de motor para ofrecer nuestra tarifa más accesible.',
    equipmentAndInstallPrice: 449,
    annualServicePrice: 350,
    monthlyEquivalent: 29.2,
    firstYearTotal: 799,
    renewalAnnualPrice: 350,
    priceUnitLabel: 'por vehículo',
    optionalExtraNote: 'Opcional: agrega Botón Físico SOS oculto en cabina por +S/ 79 (pago único).',
    multiVehicleNote:
      '¿Tienes 2 o más vehículos particulares? Agrúpalos en una sola cuenta y comparte acceso hasta con 3 familiares independientes manteniendo esta tarifa.',
    features: [
      'Terminal GPS Europeo 4G LTE (FMC920) + batería interna de respaldo',
      'Instalación profesional oculta + SIM 4G multioperador incluida todo el año',
      'Anti-Jammer RF 24/7 automático + Modo Resguardo 20 m individual ("¿Fuiste tú?")',
      'Detección de Choque o Caída calibrada + alerta de Sabotaje de batería',
      'Avisos inteligentes de exceso de velocidad sin spam y ubicación por calle exacta',
      'Historial completo de rutas, paradas y navegación "Llegar al vehículo"',
      'App en Google Play Store, iPhone (iOS) y Consola Web · Hasta 3 familiares',
      'Sin apagado remoto de motor ni botón físico SOS (disponible en Plus)',
    ],
  },
  {
    id: 'seguridad_plus',
    name: 'CopAI GPS Seguridad Plus',
    shortName: 'Seguridad Plus',
    hardwareCode: 'Terminal Europeo 4G + Corte de Motor (FMC920)',
    tag: 'El Más Elegido • Con Apagado de Motor',
    featured: true,
    highlightBadge: 'Más Solicitado · +Apagado de Motor',
    includesEngineCut: true,
    includesSosButton: false,
    description:
      'Nuestra protección estrella: añade Apagado y Bloqueo Remoto de Motor desde tu celular con contraseña, candado vial ≤ 20 km/h y relé automotriz seguro NC, por menos de S/ 1,000 el primer año completo.',
    equipmentAndInstallPrice: 549,
    annualServicePrice: 420,
    monthlyEquivalent: 35,
    firstYearTotal: 969,
    renewalAnnualPrice: 420,
    priceUnitLabel: 'por vehículo',
    optionalExtraNote: 'Opcional: suma Botón Físico de Pánico SOS en cabina por +S/ 79 (pago único).',
    multiVehicleNote:
      'Compatible con camionetas, autos particulares, motos, taxis y cuentas familiares multi-vehículo (hasta 3 usuarios independientes).',
    features: [
      'Terminal GPS Europeo 4G LTE (FMC920 · 10–30V DC) + Relé de Corte de Motor NC',
      'Apagado y Bloqueo Remoto de Motor desde la app con contraseña (seguro ≤ 20 km/h)',
      'Desbloqueo inmediato por GPRS (cero gasto en SMS) y registro de auditoría',
      'SIM 4G multioperador activa todo el año + instalación profesional completa',
      'Anti-Jammer RF 24/7 automático + Modo Resguardo 20 m individual por vehículo',
      'Detección de Choque/Caída, Sabotaje de batería y avisos de velocidad sin spam',
      'Historial de rutas con reproductor, horas reales de motor y kilometraje',
      'Acceso completo en Google Play Store, iPhone (iOS) y Consola Web · 3 familiares',
    ],
  },
  {
    id: 'empresarial',
    name: 'CopAI GPS Empresarial',
    shortName: 'Empresarial / Flotas',
    hardwareCode: 'Terminal Europeo 4G Pro + Corte + SOS (FMC130)',
    tag: 'Flotas, Minivanes, Camiones 24V y Minería',
    featured: false,
    highlightBadge: null,
    includesEngineCut: true,
    includesSosButton: true,
    description:
      'Solución integral para empresas de transporte, minivanes Sprinter/Renault, camiones 24V y flotas en carretera o mina. Incluye hardware industrial FMC130, Apagado de Motor y Botón Físico SOS todo incluido.',
    equipmentAndInstallPrice: 649,
    annualServicePrice: 520,
    monthlyEquivalent: 43.3,
    firstYearTotal: 1169,
    renewalAnnualPrice: 520,
    priceUnitLabel: 'por vehículo',
    optionalExtraNote: 'Todo incluido: Apagado de Motor + Botón Físico SOS + Reportes Excel/PDF.',
    multiVehicleNote:
      'Descuentos especiales por volumen (+5 unidades). Subdominio corporativo propio (tuempresa.industriascopai.com) y logo de tu empresa incluidos.',
    features: [
      'Terminal Europeo 4G Industrial (FMC130 · 12 pines · 12V/24V nativo)',
      'Apagado/Bloqueo Remoto de Motor + Botón Físico de Pánico SOS incluidos',
      'Panel centralizado multi-flota en tiempo real con roles (Gerencia / Operador)',
      'Anti-Jammer 24/7 + Modo Resguardo + Choque/Caída + Sabotaje + Velocidad',
      'Auditoría completa de alertas atendidas y comandos de corte de motor',
      'Gestión de vehículos, fichas técnicas, conductores y vencimientos',
      'Reportes gerenciales exportables en Excel y PDF (km, horas motor y eventos)',
      'Soporte técnico prioritario y acompañamiento operativo para tu flota',
    ],
  },
];

/**
 * Programa Comercial para Socios Distribuidores (Modelo SaaS B2B Marca Propia)
 */
export const DISTRIBUTOR_PROGRAM = {
  badge: 'Programa Socios Distribuidores B2B',
  title: 'Crea tu propia empresa de rastreo GPS con tu marca.',
  subtitle:
    'Inicia o haz crecer tu negocio automotriz sin invertir miles de dólares en servidores ni programación. Nosotros te damos la plataforma con tu logo y color, y los equipos Teltonika 4G pre-configurados listos para instalar.',
  activationFee: 299,
  freeActivationPackUnits: 5,
  benefits: [
    {
      title: 'Panel Independiente con Tu Marca',
      description:
        'Ingresa con tu propio logo y color corporativo desde Web, iPhone y Android. Gestiona tus propios clientes particulares en una burbuja 100% privada.',
    },
    {
      title: 'Sin Mensualidad Fija que te Asuste',
      description:
        'Arranca a tu ritmo: no pagas licencias fijas mensuales. Solo abonas por cada vehículo activo que tengas operando con SIM 4G incluida.',
    },
    {
      title: 'Equipos Pre-configurados en tu Stock',
      description:
        'Te despachamos los Teltonika 4G con SIM activa, APN, sensores calibrados y cargados a tu "Mi Stock GPS". Tú solo instalas y vendes.',
    },
    {
      title: 'Libertad Total de Precios y Ganancias',
      description:
        'Tú fijas el precio de instalación y renovación anual a tus clientes. Te damos guías técnicas y manual de electricista listo para tu taller.',
    },
  ],
  hardwareWholesale: [
    {
      id: 'dist-fmc920',
      name: 'Teltonika FMC920 4G + SIM 4G lista',
      spec: '5 pines · Soporta Corte de Motor + SOS · Pre-configurado',
      unitPrice: 250,
      bulkPrice: 240,
      bulkNote: 'desde 5 und.',
    },
    {
      id: 'dist-fmc130',
      name: 'Teltonika FMC130 4G Pro + SIM 4G lista',
      spec: '12 pines · 12V/24V Industrial · Pre-configurado',
      unitPrice: 290,
      bulkPrice: 280,
      bulkNote: 'desde 5 und.',
    },
    {
      id: 'dist-accessories',
      name: 'Accesorios Profesionales (Opcionales)',
      spec: 'Kit Relé Corte de Motor 40A + Zócalo: S/ 25 · Botón SOS oculto: S/ 25',
      unitPrice: 25,
      bulkPrice: null,
      bulkNote: 'c/u',
    },
  ],
  platformTiers: [
    {
      range: '1 a 20 vehículos activos',
      monthlyPrice: 20,
      annualPrice: 190,
      badge: 'Inicio Emprendedor',
      highlight: false,
    },
    {
      range: '21 a 50 vehículos activos',
      monthlyPrice: 17,
      annualPrice: 165,
      badge: 'Socio en Crecimiento',
      highlight: true,
    },
    {
      range: '51+ vehículos activos',
      monthlyPrice: 15,
      annualPrice: 145,
      badge: 'Mayorista / Flotas',
      highlight: false,
    },
  ],
  profitDefaults: {
    sampleSellingFirstYear: 900,
    sampleRenewalPrice: 380,
    estimatedElectricianCost: 65,
    relayCost: 25,
  },
};

/**
 * Especificaciones de los equipos de manufactura europea
 */
export const EUROPEAN_HARDWARE = [
  {
    id: 'fmc920',
    badge: 'Estándar Europeo 4G · Corte de Motor',
    modelTitle: 'Terminal Europeo 4G Compact',
    referenceCode: 'Serie Teltonika FMC920 4G LTE',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc920-copai.jpg',
    idealFor: 'Autos particulares, Camionetas Pick-Up, SUVs, Taxis, Motos y Cuentas Familiares',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + SIM Multioperador Internacional' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC (Sistemas de 12V y 24V)' },
      { label: 'Apagado de Motor', value: 'Salida DOUT1 (Relé NC seguro · vía GPRS sin SMS)' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh integrada (alerta sabotaje 0V)' },
      { label: 'Dimensiones', value: '79 × 43 × 12 mm (Ultradelgado para ocultamiento seguro)' },
      { label: 'Sensores Activos', value: 'Ignición, Remolque, Choque/Caída, Anti-Jammer 24/7 y SOS' },
    ],
  },
  {
    id: 'fmc130',
    badge: 'Estándar Europeo Industrial · 12 Pines',
    modelTitle: 'Terminal Europeo 4G Pro + SOS',
    referenceCode: 'Serie Teltonika FMC130 4G LTE',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc130-copai.jpg',
    idealFor: 'Flotas, Minivanes Mercedes-Benz / Renault, Camiones 24V, Tráileres y Minería',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0 de alto desempeño' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC industrial con protección contra picos' },
      { label: 'Entradas / Salidas', value: '12 Pines: Ignición + Botón SOS dedicado + Corte de Motor' },
      { label: 'Sensores de Seguridad', value: 'Anti-Jammer 24/7, Choque calibrado, Remolque y Sabotaje' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh con aviso inmediato de corte eléctrico' },
      { label: 'Memoria Offline', value: 'Hasta 220,000 registros históricos en ruta sin cobertura' },
    ],
  },
];

/**
 * Capacidades reales verificadas de la plataforma y aplicaciones móviles CopAI GPS
 */
export const PLATFORM_CAPABILITIES = [
  {
    title: 'Apagado y Bloqueo Remoto de Motor',
    description:
      'Control coherente de 3 estados (Bloquear / Apagar / Desbloquear) desde el celular con contraseña obligatoria y protección vial ≤ 20 km/h para nunca poner en riesgo a tus ocupantes.',
  },
  {
    title: 'Modo Resguardo 20 m + Anti-Jammer 24/7',
    description:
      'Escudo individual por vehículo al estacionar con aviso interactivo "¿Fuiste tú?", detección de remolque/desplazamiento y vigilancia Anti-Jammer RF automática las 24 horas.',
  },
  {
    title: 'Detección de Choques, Caídas y Sabotaje',
    description:
      'Acelerómetro calibrado para impactos reales o caídas en moto más alerta inmediata por desconexión de batería, con notificaciones Push/FCM que suenan incluso con el celular bloqueado.',
  },
  {
    title: 'Navegación "Llegar hasta el Vehículo"',
    description:
      'Visualiza la calle exacta donde está tu unidad y abre la ruta paso a paso desde tu celular hasta el vehículo con un toque, o comparte la ubicación por WhatsApp.',
  },
  {
    title: 'Acceso Familiar Independiente (Hasta 3 Personas)',
    description:
      'Habilita hasta 3 usuarios en cuentas particulares con su propio correo y contraseña. Cada usuario controla su propio Modo Resguardo sin molestar a los demás.',
  },
  {
    title: 'Historial Libre y Reportes Excel / PDF',
    description:
      'Reproduce recorridos pasados con zoom libre, puntos de parada, kilómetros exactos, horas reales de motor encendido y descarga reportes consolidados en Excel y PDF.',
  },
];

/**
 * Preguntas frecuentes (FAQ) comerciales y técnicas
 */
export const FAQ_ITEMS = [
  {
    question: '¿Cuál es la diferencia entre el Plan Personal (S/ 799), Seguridad Plus (S/ 969) y Empresarial (S/ 1,169)?',
    answer:
      'Todos incluyen equipo europeo 4G, SIM multioperador todo el año, Anti-Jammer 24/7, Modo Resguardo 20 m, Choque/Caída y Sabotaje de batería. El Plan Personal (S/ 799) es nuestra opción de entrada sin corte de motor. Seguridad Plus (S/ 969) añade Apagado y Bloqueo Remoto de Motor desde el celular. Y Empresarial (S/ 1,169) incluye hardware industrial FMC130 de 12 pines, Corte de Motor, Botón Físico SOS, roles y reportes gerenciales.',
  },
  {
    question: '¿Es seguro el Apagado de Motor Remoto? ¿Puede apagarse el vehículo solo en carretera?',
    answer:
      'Totalmente seguro. Primero, la plataforma exige tu contraseña y bloquea automáticamente el apagado si el vehículo supera los 20 km/h. Segundo, instalamos un relé automotriz en modo Normalmente Cerrado (NC), lo que garantiza que si alguna vez se daña el fusible o el GPS, tu vehículo sigue circulando con normalidad y jamás se apaga solo.',
  },
  {
    question: '¿Puedo agregar el Botón Físico de Pánico SOS en los planes Personal o Seguridad Plus?',
    answer:
      'Sí. Puedes añadir el Botón Físico SOS instalado discretamente en cabina por un pago único adicional de S/ 79 (no sube tu renovación anual). En el Plan Empresarial el Botón Físico SOS ya viene incluido.',
  },
  {
    question: '¿Cómo funciona el pago del primer año y la renovación?',
    answer:
      'Sin cobros mensuales ocultos ni sorpresas: al instalar abonas el equipo con instalación más el primer año completo de servicio (SIM 4G + Plataforma Cloud + Apps). A partir del segundo año, solo renuevas el servicio anual (desde S/ 350 al año, equivalente a S/ 29.20 al mes).',
  },
  {
    question: '¿Cómo puedo trabajar como Socio Distribuidor con mi propia marca?',
    answer:
      'Con nuestro Programa Socios B2B no pagas mensualidad fija. Te entregamos tu panel con tu logo y color (activación S/ 299, o GRATIS si arrancas con tu pack de 5 equipos), te enviamos los GPS Teltonika 4G pre-configurados desde S/ 240 y solo abonas desde S/ 15 a S/ 20/mes (o pago anual con descuento) por cada vehículo activo con SIM 4G incluida.',
  },
  {
    question: '¿Qué pasa si cruzo una carretera en provincia o mina donde no hay señal celular?',
    answer:
      'El posicionamiento satelital GPS nunca se detiene. El equipo europeo almacena hasta 220,000 puntos de ruta en su memoria flash interna y los sube automáticamente apenas recupera señal 4G, sin perder ni un kilómetro del recorrido ni disparar falsas alertas antiguas.',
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
