/**
 * ============================================================================
 * CATÁLOGO COMERCIAL Y CONFIGURACIÓN DE PRECIOS — INDUSTRIAS COPAI GPS
 * ============================================================================
 * Archivo centralizado para editar precios, planes, categorías de vehículos,
 * las 5 capas de seguridad activa, números de contacto y preguntas frecuentes.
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
  tagline: 'Ingeniería GPS europea 4G con 5 capas de seguridad activa.',
  subTagline:
    'Protección inteligente con Modo Resguardo 20 m, Anti-Jammer, Detección de Choques/Caídas, Sabotaje de Batería y Botón SOS. Para autos, camionetas, motos, minivanes, camiones y tráileres desde Android, iPhone y Web.',
  apps: {
    googlePlayStatus: 'Disponible en Google Play Store',
    iosStatus: 'Web App Nativa para iPhone & iPad (iOS)',
    webPlatformStatus: 'Consola Web Cloud en industriascopai.com',
  },
};

/**
 * 5 Capas de Seguridad Activa (Diferenciador exclusivo CopAI GPS)
 */
export const SECURITY_LAYERS = [
  {
    id: 'resguardo',
    badge: 'Exclusivo CopAI',
    title: 'Modo Resguardo 20 m + Anti-Jammer',
    accent: 'violet',
    description:
      'Activa tu escudo privado desde el celular al estacionar. Si encienden el motor te pregunta "¿Fuiste tú?"; si remolcan o desplazan tu unidad más de 20 m (incluso con batería cortada) o detecta un inhibidor de señal (Jammer), dispara alerta inmediata.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'choque',
    badge: 'Protección Familiar',
    title: 'Detección de Choque y Caídas',
    accent: 'fuchsia',
    description:
      'Acelerómetro europeo calibrado para detectar impactos fuertes o caídas en moto, enviando una alerta inmediata a tus familiares con la calle exacta, velocidad del impacto y el trazo previo/posterior al accidente.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'sabotaje',
    badge: 'Respaldo Interno',
    title: 'Alerta de Sabotaje de Batería',
    accent: 'orange',
    description:
      'Su batería Li-Ion integrada detecta al instante cualquier desconexión o corte de energía de 12V/24V, enviando alerta crítica con sirena incluso con el celular bloqueado.',
    includedIn: 'Incluido en todos los planes',
  },
  {
    id: 'panico',
    badge: 'Seguridad Plus & Flotas',
    title: 'Botón Físico de Pánico SOS',
    accent: 'red',
    description:
      'Pulsador físico oculto en cabina para que el conductor o familia solicite auxilio silencioso con un toque, activando sirena, ubicación satelital exacta y seguimiento en vivo.',
    includedIn: 'Planes Seguridad Plus y Empresarial',
  },
  {
    id: 'velocidad',
    badge: 'Control Vial',
    title: 'Control de Exceso de Velocidad',
    accent: 'amber',
    description:
      'Define límites de velocidad personalizados por vehículo o empresa y recibe avisos en tiempo real junto con historial de excesos y reportes gerenciales.',
    includedIn: 'Incluido en todos los planes',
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
      'Protección inteligente para tu camioneta o auto particular. Activa el Modo Resguardo (perímetro 20 m y anti-jammer) al estacionar, recibe alertas de sabotaje de batería o posible choque y navega en un toque hasta tu vehículo.',
    examples: ['Camionetas Pick-Up (Hilux, Amarok, Frontier, L200)', 'SUVs y Crossovers', 'Autos Sedán y Hatchback'],
    image: '/images/vehiculo-camioneta-particular.jpg',
    recommendedPlan: 'Personal (S/ 889) o Seguridad Plus (S/ 1,039)',
    voltageSpec: 'Sistema 12V DC con batería interna de respaldo',
  },
  {
    id: 'multifamiliar',
    badge: 'Hasta 3 Usuarios por Cuenta',
    title: 'Multi-Vehículo Familiar',
    subtitle: '2 o más vehículos particulares en una sola cuenta familiar',
    description:
      'Agrupa varios vehículos particulares bajo una misma cuenta y habilita hasta 3 usuarios familiares totalmente independientes (cada uno controla su propio Modo Resguardo sin molestar a los demás) y todos reciben alertas de emergencia o choque.',
    examples: ['2 o 3 vehículos de la familia en un solo mapa', 'Hasta 3 accesos independientes (Padres e Hijos)', 'Aviso automático a la familia ante choques o SOS'],
    image: '/images/vehiculo-multifamiliar.jpg',
    recommendedPlan: 'CopAI GPS Personal o Seguridad Plus',
    voltageSpec: 'Gestión unificada sin costo corporativo adicional',
  },
  {
    id: 'minivanes',
    badge: 'Transporte de Pasajeros',
    title: 'Minivanes, Sprinter y Transporte Turístico',
    subtitle: 'Mercedes-Benz Sprinter, Renault Master, H1 y Flotas Interprovinciales',
    description:
      'Diseñado para transporte de pasajeros, turismo y personal en ciudad y carretera. Botón físico SOS en cabina, alerta automática de choque, control de exceso de velocidad, reproducción de rutas históricas y reportes en Excel y PDF.',
    examples: ['Mercedes-Benz Sprinter', 'Renault Master / Kangoo', 'Hyundai H1, Toyota Hiace, Volkswagen Crafter'],
    image: '/images/flota-mercedes-sprinter.jpg',
    recommendedPlan: 'Seguridad Plus (S/ 1,039) o Empresarial (S/ 1,189)',
    voltageSpec: 'Cobertura nacional 4G + Memoria interna en zonas sin señal',
  },
  {
    id: 'camiones',
    badge: '12V y 24V Nativo',
    title: 'Camiones, Tráileres y Carga Pesada',
    subtitle: 'Tractocamiones, Furgones, Volquetes y Operaciones Mineras',
    description:
      'Nuestros terminales europeos soportan nativamente 10V a 30V DC (12V y 24V) sin reductores riesgosos. Calibrados para rutas de altura y trocha minera con detección de sabotaje, anti-jammer, horas reales de motor y reportes gerenciales.',
    examples: ['Camiones y Tractocamiones 24V', 'Camionetas y volquetes de ruta minera', 'Furgones de Reparto y Maquinaria'],
    image: '/images/vehiculo-camion-trailer.jpg',
    recommendedPlan: 'CopAI GPS Empresarial / Flotas (S/ 1,189)',
    voltageSpec: 'Rango eléctrico industrial 10 – 30V DC (12V / 24V)',
  },
  {
    id: 'motos',
    badge: 'Ultracompacto + Anticaída',
    title: 'Motos y Vehículos Compactos',
    subtitle: 'Motocicletas Personales, Delivery y Unidades Lineales',
    description:
      'Con solo 12 mm de espesor se oculta fácilmente en cualquier moto. Su Modo Resguardo detecta si levantan o suben la moto apagada a una camioneta (remolque/inclinación), y su sensor de caídas/choques avisa al instante a tu familia.',
    examples: ['Motocicletas urbanas y de ruta', 'Flotas de mensajería y reparto', 'Cuatrimotos y vehículos compactos'],
    image: '/images/vehiculo-moto.jpg',
    recommendedPlan: 'CopAI GPS Personal (S/ 889)',
    voltageSpec: 'Ultradelgado (79 × 43 × 12 mm) + sensor de inclinación y caída',
  },
];

/**
 * Planes comerciales oficiales con precios competitivos en Soles (PEN)
 * Estrategia comercial optimizada:
 * - Personal (S/ 889): Puerta de entrada inteligente sin botón físico SOS (FMC920)
 * - Seguridad Plus (S/ 1,039): Plan estrella con Hardware FMC130 + Botón Físico SOS (+S/ 150)
 * - Empresarial (S/ 1,189): Plataforma multi-flota con roles, auditoría y reportes gerenciales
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
    description:
      'Protección inteligente 4G con Modo Resguardo, detección de choques/caídas y sabotaje de batería. Sin botón físico SOS para mantener una tarifa accesible.',
    equipmentAndInstallPrice: 499,
    annualServicePrice: 390,
    monthlyEquivalent: 32.5,
    firstYearTotal: 889,
    renewalAnnualPrice: 390,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      '¿Tienes 2 o más vehículos particulares? Agrúpalos en una sola cuenta y comparte acceso hasta con 3 familiares independientes manteniendo esta tarifa.',
    features: [
      'Terminal GPS Europeo 4G LTE (FMC920) + batería interna de respaldo',
      'Instalación profesional oculta + SIM 4G multioperador incluida todo el año',
      'Modo Resguardo 20 m: aviso "¿Fuiste tú?", remolque y vigilancia Anti-Jammer',
      'Detección automática de Choque o Caída (Crash Detection) con aviso familiar',
      'Alerta instantánea con sirena por corte de batería (Sabotaje) y velocidad',
      'Ubicación en vivo con nombre de calle + navegación "Llegar al vehículo"',
      'Historial completo de rutas, paradas y velocidades desde Android, iPhone y Web',
      'Hasta 3 usuarios familiares independientes (sin Botón Físico SOS)',
    ],
  },
  {
    id: 'seguridad_plus',
    name: 'CopAI GPS Seguridad Plus',
    shortName: 'Seguridad Plus',
    hardwareCode: 'Terminal Europeo 4G Pro + Botón SOS (FMC130)',
    tag: 'El Más Elegido • Con Botón Físico SOS',
    featured: true,
    highlightBadge: 'Más Solicitado · +Botón SOS',
    description:
      'Máxima protección con equipo europeo profesional de 12 pines y Botón Físico de Pánico SOS cableado discretamente en cabina, por solo S/ 150 más que el Personal.',
    equipmentAndInstallPrice: 599,
    annualServicePrice: 440,
    monthlyEquivalent: 36.7,
    firstYearTotal: 1039,
    renewalAnnualPrice: 440,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      'Compatible con camionetas particulares, familias multi-vehículo (hasta 3 usuarios independientes) y unidades de trabajo 12V o 24V.',
    features: [
      'Terminal GPS Europeo 4G Pro (FMC130 · 10–30V DC para 12V y 24V)',
      'Botón Físico de Pánico SOS instalado discretamente en cabina',
      'SIM 4G multioperador activa todo el año + instalación profesional incluida',
      'Las 5 alertas críticas: Pánico SOS, Sabotaje, Choque/Caída, Resguardo y Velocidad',
      'Modo Resguardo 20 m independiente por usuario + detección de remolque y Jammer',
      'Alerta con dirección exacta, seguimiento en rojo y cierre sincronizado entre equipos',
      'Historial de rutas con reproductor, horas reales de motor y kilometraje',
      'Acceso completo en App Android (Play Store), iPhone (iOS) y Consola Web',
    ],
  },
  {
    id: 'empresarial',
    name: 'CopAI GPS Empresarial',
    shortName: 'Empresarial / Flotas',
    hardwareCode: 'Terminal Europeo 4G Industrial + SOS (FMC130)',
    tag: 'Flotas, Minivanes, Camiones y Minería',
    featured: false,
    highlightBadge: null,
    description:
      'Centro de control multi-flota para empresas de transporte, minivanes Sprinter/Renault, camiones 24V y operaciones en carretera o mina.',
    equipmentAndInstallPrice: 649,
    annualServicePrice: 540,
    monthlyEquivalent: 45,
    firstYearTotal: 1189,
    renewalAnnualPrice: 540,
    priceUnitLabel: 'por vehículo',
    multiVehicleNote:
      'Descuentos especiales por volumen (+5 unidades). Subdominio propio (tuempresa.industriascopai.com) y marca corporativa disponibles.',
    features: [
      'Terminal GPS Europeo 4G Industrial (FMC130 · 12V / 24V) + Botón Físico SOS',
      'Panel centralizado multi-flota en tiempo real con filtro por empresa y unidad',
      'Las 5 alertas de seguridad + auditoría completa de quién atendió cada evento',
      'Modo Resguardo 20 m + Anti-Jammer + Detección de Choques calibrada para trocha',
      'Gestión de vehículos, fichas técnicas, conductores y accesos por roles (Admin/Operador)',
      'Reportes gerenciales exportables en Excel y PDF (km, horas motor y alertas)',
      'App móvil en Google Play Store, iPhone y Consola de Despacho Web 24/7',
      'Soporte técnico prioritario y acompañamiento operativo empresarial',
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
      { label: 'Sensores Activos', value: 'Ignición, Remolque/Inclinación, Choque/Caída, Jamming y Unplug' },
    ],
  },
  {
    id: 'fmc130',
    badge: 'Estándar Europeo Pro + Botón SOS',
    modelTitle: 'Terminal Europeo 4G Pro + SOS',
    referenceCode: 'Serie Teltonika FMC130 4G LTE',
    origin: 'Fabricado en Europa (Lituania)',
    image: '/images/fmc130-copai.jpg',
    idealFor: 'Camionetas de trabajo, Minivanes Mercedes-Benz / Renault, Camiones 24V, Tráileres y Flotas',
    highlights: [
      { label: 'Conectividad', value: '4G LTE Cat 1 + Bluetooth LE 4.0 de alto desempeño' },
      { label: 'Rango Eléctrico', value: '10 – 30 V DC con protección contra sobretensiones' },
      { label: 'Entradas Dedicadas', value: 'Ignición + Entrada digital dedicada a Botón Físico SOS en cabina' },
      { label: 'Sensores de Seguridad', value: 'Choque/Accidente (Crash Trace), Remolque, Anti-Jammer y Sabotaje' },
      { label: 'Batería de Respaldo', value: 'Li-Ion 3.7V 170 mAh con alerta instantánea de sabotaje 0V' },
      { label: 'Memoria Offline', value: 'Hasta 220,000 registros históricos en zonas de carretera o mina sin señal' },
    ],
  },
];

/**
 * Capacidades reales verificadas de la plataforma y aplicaciones móviles CopAI GPS
 */
export const PLATFORM_CAPABILITIES = [
  {
    title: 'Modo Resguardo 20 m + Anti-Jammer',
    description:
      'Activa tu escudo privado al estacionar. Si alguien enciende el motor, remolca tu vehículo, lo mueve fuera de 20 metros o intenta bloquear la señal con un Jammer, te avisa al instante.',
  },
  {
    title: 'Detección de Choques y Caídas (Crash Trace)',
    description:
      'Si ocurre un impacto fuerte o caída en moto, tus familiares reciben una alerta prioritaria con la dirección exacta y el registro de velocidad de los segundos previos al accidente.',
  },
  {
    title: 'Centro de Seguridad Inteligente + Push en Bolsillo',
    description:
      'Panel moderno por categorías (Pánico, Sabotaje, Velocidad, Resguardo y Choque) con notificaciones Push/FCM que suenan incluso con la app cerrada y pantalla bloqueada.',
  },
  {
    title: 'Navegación "Llegar hasta el Vehículo"',
    description:
      'Visualiza la calle o avenida exacta donde está tu unidad y abre la ruta paso a paso desde tu celular hasta el vehículo con un solo toque, o compártela por WhatsApp.',
  },
  {
    title: 'Acceso Familiar Independiente (Hasta 3 Personas)',
    description:
      'Habilita hasta 3 usuarios en cuentas particulares con su propio correo y contraseña. Cada usuario controla su propio Modo Resguardo sin interferir con los demás.',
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
    question: '¿Cuál es la diferencia principal entre el Plan Personal (S/ 889) y Seguridad Plus (S/ 1,039)?',
    answer:
      'Ambos incluyen rastreo 4G en vivo, Modo Resguardo 20 m, Anti-Jammer, Detección de Choques/Caídas y Sabotaje de Batería. La diferencia es que el Plan Personal utiliza el equipo compacto FMC920 sin botón físico de pánico, mientras que Seguridad Plus incorpora el terminal profesional FMC130 (12 pines) junto con el Botón Físico SOS instalado discretamente en cabina por solo S/ 150 de diferencia.',
  },
  {
    question: '¿Cómo funciona el Modo Resguardo y la protección Anti-Jammer?',
    answer:
      'Cuando dejas tu auto o moto estacionado, tocas el ícono de escudo en tu celular. Si encienden el motor recibirás un aviso interactivo "¿Fuiste tú?" para desactivarlo o activar seguimiento inmediato en rojo. Si lo remolcan, lo mueven más de 20 metros (incluso desconectando la batería) o detecta un inhibidor de señal (Jammer), dispara alerta inmediata exclusivamente a tu cuenta.',
  },
  {
    question: '¿La detección de choques o caídas da falsas alarmas en trochas o rompemuelles?',
    answer:
      'No. Calibramos el acelerómetro europeo con umbrales profesionales (duración sostenida y fuerza G real de impacto) pensados para pistas y trochas del Perú, de modo que baches comunes no disparen falsos avisos, pero un choque o caída fuerte sí alerte al instante a tus familiares con la ubicación exacta.',
  },
  {
    question: '¿Cómo funciona el pago del primer año y la renovación?',
    answer:
      'Todo es transparente y sin letras chicas: antes de la instalación abonas el equipo con instalación más el primer año completo de servicio (incluye SIM 4G multioperador, plataforma Cloud y Apps). A partir del segundo año, solo renuevas el servicio anual (desde S/ 390 al año, equivalente a S/ 32.50 al mes).',
  },
  {
    question: 'Tengo 2 camionetas particulares y quiero que mi esposa e hijo también las vean. ¿Necesito el plan Empresarial?',
    answer:
      'No. En CopAI GPS puedes registrar varios vehículos particulares bajo tu misma cuenta manteniendo el Plan Personal o Seguridad Plus, con hasta 3 usuarios familiares independientes incluidos sin costo corporativo adicional.',
  },
  {
    question: '¿Qué pasa si cruzo una carretera en provincia o mina donde no hay señal celular?',
    answer:
      'El posicionamiento satelital GPS nunca se detiene. El equipo europeo almacena hasta 220,000 puntos de ruta en su memoria flash interna y los sube automáticamente apenas recupera señal 4G, sin perder ni un kilómetro del recorrido.',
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
