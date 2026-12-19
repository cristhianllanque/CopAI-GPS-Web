import React, { useState, useMemo } from 'react';
import {
  Smartphone,
  Check,
  ChevronRight,
  ChevronDown,
  Users,
  BellRing,
  FileSpreadsheet,
  MessageCircle,
  Mail,
  Menu,
  X,
  ZoomIn,
  Globe,
  ShieldCheck,
  Shield,
  ShieldAlert,
  AlertOctagon,
  Unplug,
  Cpu,
  Sparkles,
  Power,
  Store,
  PackageCheck,
  Building2,
  Briefcase,
  Award,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SECURITY_LAYERS,
  VEHICLE_CATEGORIES,
  PRICING_PLANS,
  DISTRIBUTOR_PROGRAM,
  ENTERPRISE_ADDON_SERVICES,
  EUROPEAN_HARDWARE,
  PLATFORM_CAPABILITIES,
  FAQ_ITEMS,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from './config/catalogConfig';
import {
  SatelliteEcosystemDiagram,
  VehicleShieldBlueprint,
  SafeImmobilizerDiagram,
  DistributorPeruFlowIllustration,
  PlatformDevicesMockup,
} from './components/TechIllustrations';
import DistributorCalculator from './components/DistributorCalculator';

function formatPEN(amount) {
  return `S/ ${Number(amount).toLocaleString('es-PE')}`;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero interactivo por categoría vehicular
  const [heroVehicleIndex, setHeroVehicleIndex] = useState(0);

  // Filtro de galería de vehículos
  const [activeVehicleFilter, setActiveVehicleFilter] = useState('todos');

  // Pestaña en sección de hardware Teltonika
  const [hardwareTab, setHardwareTab] = useState('especificaciones');

  // Cotizador rápido B2C (Clientes Finales)
  const [selectedPlanId, setSelectedPlanId] = useState('seguridad_plus');
  const [vehicleCount, setVehicleCount] = useState(1);
  const [selectedVehicleType, setSelectedVehicleType] = useState('Camioneta / Auto Particular');

  // Acordeón FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Lightbox de hardware
  const [lightboxImage, setLightboxImage] = useState(null);

  // Modal interactivo de cotización
  const [quoteModalProduct, setQuoteModalProduct] = useState(null);
  const [modalCustomerName, setModalCustomerName] = useState('');
  const [modalVehicleDetails, setModalVehicleDetails] = useState('');
  const [modalUnitsCount, setModalUnitsCount] = useState(1);

  // Formulario rápido de contacto
  const [quoteName, setQuoteName] = useState('');
  const [quoteType, setQuoteType] = useState('Cliente Final (B2C)');
  const [quoteVehicleDesc, setQuoteVehicleDesc] = useState('');
  const [quoteCity, setQuoteCity] = useState('');

  const activeHeroVehicle = VEHICLE_CATEGORIES[heroVehicleIndex] || VEHICLE_CATEGORIES[0];

  const filteredVehicles = useMemo(() => {
    if (activeVehicleFilter === 'todos') return VEHICLE_CATEGORIES;
    return VEHICLE_CATEGORIES.filter((v) => v.id === activeVehicleFilter);
  }, [activeVehicleFilter]);

  const activePlan = useMemo(() => {
    return PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[1];
  }, [selectedPlanId]);

  const b2cCalc = useMemo(() => {
    const count = Math.max(1, Math.min(100, Number(vehicleCount) || 1));
    return {
      count,
      firstYearTotal: activePlan.firstYearTotal * count,
      renewalAnnualTotal: activePlan.renewalAnnualPrice * count,
    };
  }, [activePlan, vehicleCount]);

  const b2cSummaryText = useMemo(() => {
    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo cotizar el plan ${activePlan.name} (${activePlan.hardwareModel}):`,
      `• Tipo de vehículo: ${selectedVehicleType}`,
      `• Cantidad de unidades: ${b2cCalc.count} ${b2cCalc.count === 1 ? 'vehículo' : 'vehículos'}`,
      `• Precio inicial (12 meses incluidos): ${formatPEN(b2cCalc.firstYearTotal)} (${formatPEN(activePlan.firstYearTotal)} c/u)`,
      `• Renovación anual desde 2do año: ${formatPEN(b2cCalc.renewalAnnualTotal)}/año (${formatPEN(activePlan.renewalAnnualPrice)} c/u)`,
      `Quedo atento(a) para coordinar disponibilidad e instalación.`,
    ].join('\n');
  }, [activePlan, selectedVehicleType, b2cCalc]);

  const openProductQuoteModal = (item) => {
    setQuoteModalProduct(item);
    setModalVehicleDetails(item.defaultVehicle || '');
    setModalUnitsCount(1);
  };

  const buildModalQuoteText = () => {
    if (!quoteModalProduct) return '';
    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo solicitar información y cotización:`,
      `• Producto / Servicio: ${quoteModalProduct.title}`,
      quoteModalProduct.priceLabel ? `• Referencia: ${quoteModalProduct.priceLabel}` : null,
      `• Cantidad estimada: ${modalUnitsCount}`,
      modalCustomerName ? `• Nombre / Empresa: ${modalCustomerName}` : null,
      modalVehicleDetails ? `• Detalle / Vehículo(s): ${modalVehicleDetails}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildDirectContactText = () => {
    return [
      `Hola ${BRAND_CONFIG.companyName}, solicito información comercial de CopAI GPS:`,
      `• Perfil: ${quoteType}`,
      quoteName ? `• Nombre / Empresa: ${quoteName}` : null,
      quoteVehicleDesc ? `• Vehículo(s) o volumen de kits: ${quoteVehicleDesc}` : null,
      quoteCity ? `• Ciudad / Región: ${quoteCity}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const navLinks = [
    { href: '#vehiculos', label: 'Vehículos' },
    { href: '#tecnologia', label: 'Equipos 4G' },
    { href: '#seguridad', label: 'Seguridad' },
    { href: '#planes', label: 'Planes B2C' },
    { href: '#servicios', label: 'Empresas' },
    { href: '#socios', label: 'Socios B2B', highlight: true },
    { href: '#calculadora-b2b', label: 'Rentabilidad' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <div className="min-h-screen w-full bg-white text-[#1d1d1f] overflow-x-hidden">
      {/* =====================================================================
          1. BARRA DE NAVEGACIÓN MINIMALISTA ESTILO APPLE
      ====================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/88 backdrop-blur-xl border-b border-black/[0.07]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <img
              src="/images/logo-copai.png"
              alt="Industrias CopAI — CopAI GPS"
              className="h-9 w-auto object-contain"
            />
            <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-widest text-[#0066cc] bg-[#0066cc]/[0.08] px-2.5 py-1 rounded-full">
              Perú · 4G LTE
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium text-[#1d1d1f]/80">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  link.highlight
                    ? 'text-[#0066cc] font-semibold hover:text-[#0055b3] transition-colors'
                    : 'hover:text-[#0066cc] transition-colors'
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href="#socios"
              className="px-4 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-semibold transition-all"
            >
              Ser Distribuidor
            </a>
            <a
              href="#planes"
              className="px-4 py-2 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs font-semibold transition-all"
            >
              Ver Planes
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#1d1d1f] hover:bg-[#f5f5f7]"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-black/10 px-4 pt-3 pb-5">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl ${
                    link.highlight
                      ? 'bg-[#0066cc]/10 text-[#0066cc] font-semibold'
                      : 'bg-[#f5f5f7] text-[#1d1d1f]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO MINIMALISTA APPLE / TESLA + ARQUITECTURA DIBUJADA
      ====================================================================== */}
      <section className="w-full pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Columna Izquierda */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-xs font-medium text-[#1d1d1f]">
              <span className="w-2 h-2 rounded-full bg-[#0066cc]" />
              <span>Industrias CopAI · Tecnología GPS Europea 4G en todo el Perú</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight text-[#1d1d1f] leading-[1.05]">
              Precisión satelital.{' '}
              <span className="text-[#0066cc]">Seguridad sin compromisos.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
              Equipos originales <strong className="text-[#1d1d1f]">Teltonika FMC920 y FMC130 4G</strong>,{' '}
              <strong className="text-[#1d1d1f]">inmovilización remota segura</strong>,{' '}
              <strong className="text-[#1d1d1f]">Anti-Jammer RF 24/7</strong> y{' '}
              <strong className="text-[#1d1d1f]">Modo Resguardo 20 m</strong>. Soluciones integrales
              para conductores, flotas corporativas y{' '}
              <strong className="text-[#1d1d1f]">socios distribuidores a nivel nacional</strong>.
            </p>

            {/* Selector Interactivo Rápido de Categoría */}
            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#6e6e73] mb-3">
                Explora por tipo de vehículo:
              </p>
              <div className="flex flex-wrap gap-2">
                {VEHICLE_CATEGORIES.map((cat, idx) => {
                  const isSelected = heroVehicleIndex === idx;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setHeroVehicleIndex(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1d1d1f] text-white shadow-xs'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                      }`}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs Claros B2C vs B2B */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#planes"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-sm font-semibold transition-all shadow-xs"
              >
                <span>Ver Planes Clientes (desde S/ 899)</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#socios"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-sm font-semibold transition-all"
              >
                <Store className="w-4 h-4 text-[#0066cc]" />
                <span>Programa Distribuidores B2B</span>
              </a>
            </div>

            {/* Plataformas compatibles */}
            <div className="pt-4 border-t border-black/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Smartphone className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>App Google Play</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Smartphone className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>Web App iPhone</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Globe className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>Consola Web 24/7</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Showcase Interactivo */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.07] overflow-hidden shadow-xs">
              <div className="relative aspect-[16/9] bg-white overflow-hidden">
                <img
                  key={activeHeroVehicle.image}
                  src={activeHeroVehicle.image}
                  alt={activeHeroVehicle.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-bold px-3.5 py-1.5 rounded-full border border-black/10 shadow-2xs">
                    {activeHeroVehicle.badge}
                  </span>
                  <span className="bg-[#1d1d1f]/90 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                    {activeHeroVehicle.voltageSpec}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-black/10 flex flex-wrap items-center gap-3 text-xs shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-[#1d1d1f]">{activeHeroVehicle.title}</span>
                  <span className="text-[#6e6e73] hidden sm:inline">•</span>
                  <span className="text-[#0066cc] font-semibold">
                    {activeHeroVehicle.recommendedPlan}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="space-y-1 max-w-xl">
                  <p className="text-xs font-semibold text-[#0066cc]">{activeHeroVehicle.subtitle}</p>
                  <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                    {activeHeroVehicle.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openProductQuoteModal({
                      title: `CopAI GPS para ${activeHeroVehicle.title}`,
                      priceLabel: activeHeroVehicle.recommendedPlan,
                      defaultVehicle: activeHeroVehicle.examples[0] || activeHeroVehicle.title,
                    })
                  }
                  className="shrink-0 px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  Solicitar información
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Ilustración Técnica 1: Arquitectura Completa Dibujada */}
        <div className="mt-12">
          <SatelliteEcosystemDiagram />
        </div>
      </section>

      {/* =====================================================================
          3. CATÁLOGO UNIVERSAL DE VEHÍCULOS
      ====================================================================== */}
      <section
        id="vehiculos"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-y border-black/[0.06]"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Compatibilidad Vehicular • 10V a 30V DC
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Diseñado para cada unidad y operación.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73] max-w-3xl">
                Desde vehículos personales y motos hasta minivanes de pasajeros, camiones de carga
                pesada 24V y flotas corporativas en todo el Perú.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'todos', label: 'Ver Todos (5)' },
                { id: 'particulares', label: 'Autos y Camionetas' },
                { id: 'multifamiliar', label: 'Familiar' },
                { id: 'minivanes', label: 'Minivanes' },
                { id: 'camiones', label: 'Camiones 24V' },
                { id: 'motos', label: 'Motos' },
              ].map((tab) => {
                const active = activeVehicleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveVehicleFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1d1d1f] text-white'
                        : 'bg-white text-[#1d1d1f] hover:bg-black/[0.04] border border-black/[0.08]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 md:grid-cols-2 ${
              filteredVehicles.length >= 5
                ? 'lg:grid-cols-3 2xl:grid-cols-5'
                : 'lg:grid-cols-3'
            } gap-5`}
          >
            {filteredVehicles.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-black/[0.07] overflow-hidden flex flex-col justify-between hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#f5f5f7] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#1d1d1f] text-[11px] font-semibold px-3 py-1 rounded-full border border-black/10">
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-[11px] font-semibold text-[#0066cc]">{item.subtitle}</p>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#1d1d1f]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-black/[0.06]">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                        Ejemplos compatibles
                      </p>
                      <ul className="space-y-1.5">
                        {item.examples.map((ex) => (
                          <li
                            key={ex}
                            className="text-xs text-[#1d1d1f] flex items-start gap-2 font-medium"
                          >
                            <Check className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-[#fafafa] border-t border-black/[0.06] space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#6e6e73] shrink-0">Sugerido:</span>
                    <span className="font-semibold text-[#1d1d1f] text-right">
                      {item.recommendedPlan}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openProductQuoteModal({
                        title: `CopAI GPS — ${item.title}`,
                        priceLabel: item.recommendedPlan,
                        defaultVehicle: item.examples[0] || item.title,
                      })
                    }
                    className="w-full py-2.5 px-4 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Cotizar para este vehículo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HARDWARE EUROPEO TELTONIKA + ESQUEMA DE INMOVILIZACIÓN SEGURA
      ====================================================================== */}
      <section
        id="tecnologia"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Hardware Europeo Original • Teltonika Telematics (Lituania)
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Ingeniería europea. Cero improvisación.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73] max-w-3xl">
                Trabajamos exclusivamente con terminales originales Teltonika 4G LTE con respaldo
                eléctrico interno, soporte nativo 12V/24V y memoria offline para rutas en provincia.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] self-start">
              {[
                { id: 'especificaciones', label: 'Ficha Técnica' },
                { id: 'beneficios', label: '¿Por qué Teltonika 4G?' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHardwareTab(t.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    hardwareTab === t.id
                      ? 'bg-white text-[#1d1d1f] shadow-2xs'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {EUROPEAN_HARDWARE.map((hw) => {
              const personalPlan = PRICING_PLANS.find((p) => p.id === 'personal');
              const plusPlan = PRICING_PLANS.find((p) => p.id === 'seguridad_plus');
              const empPlan = PRICING_PLANS.find((p) => p.id === 'empresarial');
              return (
                <div
                  key={hw.id}
                  className="rounded-3xl bg-[#f5f5f7] border border-black/[0.07] overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0066cc] bg-white px-3.5 py-1 rounded-full border border-black/[0.06]">
                        {hw.badge}
                      </span>
                      <span className="text-xs font-medium text-[#6e6e73]">{hw.origin}</span>
                    </div>

                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
                          {hw.modelTitle}
                        </h3>
                        <p className="text-xs font-medium text-[#6e6e73] mt-0.5">
                          {hw.referenceCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openProductQuoteModal({
                            title: `${hw.modelTitle} (${hw.referenceCode})`,
                            priceLabel:
                              hw.id === 'fmc920'
                                ? `Personal ${formatPEN(personalPlan.firstYearTotal)} · Seguridad Plus ${formatPEN(plusPlan.firstYearTotal)}`
                                : `Empresarial ${formatPEN(empPlan.firstYearTotal)} (1er año completo)`,
                            defaultVehicle: hw.idealFor,
                          })
                        }
                        className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-semibold transition-all cursor-pointer shrink-0"
                      >
                        Cotizar equipo
                      </button>
                    </div>

                    <div
                      onClick={() => setLightboxImage(hw)}
                      className="mt-6 relative rounded-2xl overflow-hidden bg-white border border-black/[0.06] cursor-zoom-in group"
                    >
                      <img
                        src={hw.image}
                        alt={hw.modelTitle}
                        className="w-full h-auto object-contain max-h-[380px] mx-auto group-hover:scale-[1.01] transition-transform duration-300"
                      />
                      <button
                        type="button"
                        className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-medium px-3 py-1.5 rounded-full border border-black/10 inline-flex items-center gap-1.5 shadow-2xs"
                      >
                        <ZoomIn className="w-3.5 h-3.5 text-[#0066cc]" />
                        <span>Ampliar</span>
                      </button>
                    </div>

                    <div className="mt-5 p-3.5 rounded-2xl bg-white border border-black/[0.05] text-xs text-[#1d1d1f]">
                      <span className="font-semibold text-[#0066cc]">Recomendado para: </span>
                      <span>{hw.idealFor}</span>
                    </div>

                    {hardwareTab === 'especificaciones' ? (
                      <dl className="mt-5 divide-y divide-black/[0.07] text-xs sm:text-sm">
                        {hw.highlights.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-2.5 flex items-start justify-between gap-4"
                          >
                            <dt className="text-[#6e6e73] font-medium shrink-0">{spec.label}</dt>
                            <dd className="text-[#1d1d1f] font-semibold text-right">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <div className="mt-5 p-5 rounded-2xl bg-white border border-black/[0.06] space-y-3 text-xs sm:text-sm">
                        <div className="flex items-start gap-2.5">
                          <ShieldCheck className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                          <p className="text-[#1d1d1f]">
                            <strong>Protección Eléctrica Nativa 10–30V DC:</strong> Soporta sistemas
                            de 12V y 24V sin reductores externos riesgosos.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <BellRing className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                          <p className="text-[#1d1d1f]">
                            <strong>Batería de Respaldo Li-Ion:</strong> Detecta desconexión o corte
                            de energía principal y notifica de inmediato.
                          </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <Cpu className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                          <p className="text-[#1d1d1f]">
                            <strong>Memoria Flash Offline:</strong> Conserva los puntos en zonas sin
                            cobertura 4G y los sincroniza automáticamente al recuperar señal.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ilustración Técnica 3: Protocolo de Inmovilización Remota Segura */}
          <div className="mt-10">
            <SafeImmobilizerDiagram />
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. 6 CAPAS DE SEGURIDAD ACTIVA + BLUEPRINT VEHICULAR ESTILO TESLA
      ====================================================================== */}
      <section
        id="seguridad"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#0B0F17] text-white border-t border-white/10"
      >
        <div className="w-full space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Protección Activa 24/7</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Seis capas de ingeniería alrededor de tu vehículo.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Más que un punto en el mapa: inmovilización remota segura, vigilancia Anti-Jammer RF
                por hardware, Modo Resguardo 20 m persistente, sensores de choque y alertas claras
                sin ruido innecesario.
              </p>
            </div>
            <a
              href="#planes"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B0F17] hover:bg-slate-200 text-xs sm:text-sm font-bold transition-all shrink-0"
            >
              <span>Ver planes desde S/ 899</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Ilustración Técnica 2: Plano Cenital Vehicular */}
          <VehicleShieldBlueprint />

          {/* 6 Tarjetas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECURITY_LAYERS.map((layer) => {
              const styleMap = {
                emerald: {
                  Icon: Power,
                  border: 'border-emerald-400/35',
                  iconCls: 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/35',
                  badgeCls: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
                },
                violet: {
                  Icon: Shield,
                  border: 'border-violet-400/35',
                  iconCls: 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/35',
                  badgeCls: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
                },
                indigo: {
                  Icon: ShieldCheck,
                  border: 'border-indigo-400/35',
                  iconCls: 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/35',
                  badgeCls: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
                },
                fuchsia: {
                  Icon: AlertOctagon,
                  border: 'border-fuchsia-400/35',
                  iconCls: 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/35',
                  badgeCls: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
                },
                orange: {
                  Icon: Unplug,
                  border: 'border-orange-400/35',
                  iconCls: 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/35',
                  badgeCls: 'text-orange-300 bg-orange-500/15 border-orange-400/30',
                },
                red: {
                  Icon: ShieldAlert,
                  border: 'border-red-400/35',
                  iconCls: 'bg-red-500/20 text-red-300 ring-1 ring-red-400/35',
                  badgeCls: 'text-red-300 bg-red-500/15 border-red-400/30',
                },
              };
              const st = styleMap[layer.accent] || styleMap.violet;
              const IconComp = st.Icon;
              return (
                <div
                  key={layer.id}
                  className={`rounded-3xl p-6 bg-white/[0.04] border ${st.border} flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${st.iconCls}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${st.badgeCls}`}
                      >
                        {layer.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base sm:text-lg font-bold text-white leading-snug">
                      {layer.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 text-[11px] font-semibold text-slate-200 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{layer.includedIn}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. PLANES Y PRECIOS B2C — CLIENTES FINALES (CLARAMENTE DIFERENCIADOS)
      ====================================================================== */}
      <section
        id="planes"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-t border-black/[0.06]"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0066cc]/10 text-[#0066cc] text-[11px] font-bold uppercase tracking-widest">
                <span>Precios Públicos B2C · Clientes Finales</span>
              </div>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Planes todo incluido para tu vehículo o flota.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
                Todos los planes incluyen equipo Teltonika 4G original, instalación estándar,
                accesorios correspondientes, configuración, SIM IoT y acceso completo a la
                plataforma durante los primeros 12 meses.
              </p>
            </div>
            <a
              href="#socios"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/10 hover:bg-black/[0.03] text-xs font-semibold text-[#1d1d1f] transition-all shrink-0"
            >
              <Store className="w-4 h-4 text-[#0066cc]" />
              <span>¿Buscas precios mayoristas B2B? Ir a Distribuidores</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 3 Tarjetas de Planes B2C */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const planMessage = [
                `Hola ${BRAND_CONFIG.companyName}, deseo contratar el plan ${plan.name} (${plan.hardwareModel}):`,
                `• Precio inicial (12 meses incluidos): ${formatPEN(plan.firstYearTotal)} (${plan.priceUnitLabel})`,
                `• Renovación anual desde 2do año: ${formatPEN(plan.renewalAnnualPrice)}/año`,
              ].join('\n');

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.featured
                      ? 'border-2 border-[#0066cc] shadow-lg relative'
                      : 'border border-black/[0.08] shadow-2xs relative'
                  }`}
                >
                  {plan.highlightBadge && (
                    <div
                      className={`absolute -top-3.5 left-6 text-[11px] font-semibold uppercase tracking-wider px-4 py-1 rounded-full ${
                        plan.featured
                          ? 'bg-[#0066cc] text-white'
                          : 'bg-[#1d1d1f] text-white'
                      }`}
                    >
                      {plan.highlightBadge}
                    </div>
                  )}

                  <div>
                    <span className="text-xs font-semibold text-[#0066cc]">{plan.tag}</span>
                    <h3 className="mt-1.5 text-2xl font-bold text-[#1d1d1f]">{plan.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#6e6e73]">
                      {plan.hardwareModel}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Bloque Precio Oficial */}
                    <div className="mt-5 p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.05]">
                      <span className="text-xs font-medium text-[#6e6e73] block">
                        Precio inicial todo incluido · 1er año ({plan.priceUnitLabel})
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold tracking-tight text-[#1d1d1f]">
                          {formatPEN(plan.firstYearTotal)}
                        </span>
                        <span className="text-xs font-medium text-[#6e6e73]">12 meses incl.</span>
                      </div>

                      <div className="mt-4 pt-3 border-t border-black/[0.08] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[#6e6e73]">Equipo incluido:</span>
                          <span className="font-semibold text-[#1d1d1f]">{plan.hardwareModel}</span>
                        </div>
                        <div className="flex items-center justify-between text-[#0066cc] font-semibold">
                          <span>Renovación anual (desde 2do año):</span>
                          <span>{formatPEN(plan.renewalAnnualPrice)} / año</span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] font-medium text-[#1d1d1f] bg-[#0066cc]/[0.05] border border-[#0066cc]/15 rounded-xl px-3.5 py-2.5 leading-relaxed">
                      {plan.summaryIncludes}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1d1d1f]"
                        >
                          <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-black/[0.06]">
                    <p className="text-[11px] text-[#6e6e73] leading-relaxed mb-4">
                      {plan.multiVehicleNote}
                    </p>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          openProductQuoteModal({
                            title: `${plan.name} (${plan.hardwareModel})`,
                            priceLabel: `${formatPEN(plan.firstYearTotal)} inicial (12 meses) · Renovación ${formatPEN(plan.renewalAnnualPrice)}/año`,
                            defaultVehicle:
                              plan.id === 'empresarial'
                                ? 'Flota / Minivanes / Camiones 24V'
                                : 'Camioneta / Auto Particular',
                          })
                        }
                        className={`w-full py-3 rounded-full text-center text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          plan.featured
                            ? 'bg-[#0066cc] hover:bg-[#0055b3] text-white'
                            : 'bg-[#1d1d1f] hover:bg-black text-white'
                        }`}
                      >
                        Solicitar {plan.shortName}
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={buildWhatsAppUrl(planMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#0066cc]" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={buildMailtoUrl(`Cotización ${plan.name} — CopAI GPS`, planMessage)}
                          className="py-2 px-3 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#0066cc]" />
                          <span>Correo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cotizador Rápido B2C (Clientes Finales) */}
          <div className="mt-10 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-9 shadow-2xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0066cc]">
                    Cotizador Rápido · Clientes Finales (B2C)
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                    Estima tu inversión por cantidad de vehículos.
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PRICING_PLANS.map((plan) => {
                    const active = selectedPlanId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer border ${
                          active
                            ? 'bg-[#f5f5f7] border-[#0066cc] ring-2 ring-[#0066cc]/15'
                            : 'bg-white border-black/[0.08] hover:bg-[#f5f5f7]'
                        }`}
                      >
                        <span className="block text-xs font-bold text-[#1d1d1f]">{plan.shortName}</span>
                        <span className="block text-[11px] text-[#0066cc] font-semibold mt-0.5">
                          {formatPEN(plan.firstYearTotal)} · Renov. {formatPEN(plan.renewalAnnualPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    'Camioneta / Auto Particular',
                    'Multi-Vehículo Familiar',
                    'Minivan Sprinter / Master',
                    'Camión / Tráiler 24V',
                    'Motocicleta',
                  ].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedVehicleType(type)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        selectedVehicleType === type
                          ? 'bg-[#1d1d1f] text-white'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]">
                    Cantidad de vehículos:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setVehicleCount((c) => Math.max(1, c - 1))}
                      className="w-8 h-8 rounded-full bg-[#f5f5f7] border border-black/10 font-bold text-sm hover:bg-[#e8e8ed] cursor-pointer"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={vehicleCount}
                      onChange={(e) =>
                        setVehicleCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))
                      }
                      className="w-16 text-center font-bold text-sm bg-white border border-black/15 rounded-xl py-1.5"
                    />
                    <button
                      type="button"
                      onClick={() => setVehicleCount((c) => Math.min(100, c + 1))}
                      className="w-8 h-8 rounded-full bg-[#f5f5f7] border border-black/10 font-bold text-sm hover:bg-[#e8e8ed] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.07]">
                  <div>
                    <p className="text-xs font-semibold text-[#0066cc]">{activePlan.hardwareModel}</p>
                    <h4 className="text-lg font-bold text-[#1d1d1f]">{activePlan.name}</h4>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white text-[#1d1d1f] border border-black/[0.06]">
                    {b2cCalc.count} {b2cCalc.count === 1 ? 'unidad' : 'unidades'}
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[#6e6e73] font-medium">Total inicial (1er año completo):</span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#1d1d1f]">
                      {formatPEN(b2cCalc.firstYearTotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-[#6e6e73]">Renovación anual (desde 2do año):</span>
                    <span className="font-bold text-[#0066cc]">
                      {formatPEN(b2cCalc.renewalAnnualTotal)} / año
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <a
                    href={buildWhatsAppUrl(b2cSummaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Cotizar WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(`Cotización ${activePlan.name} (${b2cCalc.count} und.)`, b2cSummaryText)}
                    className="py-3 px-4 rounded-full bg-white hover:bg-black/5 text-[#1d1d1f] border border-black/10 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#0066cc]" />
                    <span>Enviar Correo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. SERVICIOS EMPRESARIALES ADICIONALES
      ====================================================================== */}
      <section
        id="servicios"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white border-t border-black/[0.06]"
      >
        <div className="w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[11px] font-bold uppercase tracking-widest text-[#0066cc]">
              <Building2 className="w-3.5 h-3.5" />
              <span>Servicios Empresariales Adicionales</span>
            </div>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Acompañamiento corporativo a la medida de tu operación.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Complementa tus planes empresariales con personalización visual, gestión operativa,
              capacitación técnica o integraciones a medida.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {ENTERPRISE_ADDON_SERVICES.map((svc, idx) => {
              const icons = [Layers, Sparkles, Award, Briefcase];
              const IconComp = icons[idx % icons.length];
              return (
                <div
                  key={svc.id}
                  className="rounded-3xl bg-[#f5f5f7] border border-black/[0.07] p-6 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center">
                        <IconComp className="w-5 h-5 text-[#0066cc]" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-[#6e6e73] border border-black/[0.06]">
                        {svc.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#1d1d1f]">{svc.title}</h3>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-[#0066cc]">
                        {svc.priceLabel}
                      </span>
                      <span className="text-[11px] font-medium text-[#6e6e73]">{svc.priceUnit}</span>
                    </div>

                    <p className="mt-3 text-xs text-[#6e6e73] leading-relaxed">{svc.description}</p>

                    <ul className="mt-4 pt-4 border-t border-black/[0.07] space-y-2">
                      {svc.highlights.map((h) => (
                        <li key={h} className="text-xs text-[#1d1d1f] flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openProductQuoteModal({
                        title: `Servicio Empresarial: ${svc.title}`,
                        priceLabel: `${svc.priceLabel} ${svc.priceUnit}`,
                        defaultVehicle: 'Empresa / Flota Corporativa',
                      })
                    }
                    className="mt-6 w-full py-2.5 px-4 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Solicitar servicio
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. PROGRAMA NACIONAL DE SOCIOS DISTRIBUIDORES (B2B MAYORISTA)
      ====================================================================== */}
      <section
        id="socios"
        className="w-full py-18 sm:py-24 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#0B0F17] text-white border-t border-white/10"
      >
        <div className="w-full space-y-10">
          {/* Cabecera B2B */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-[11px] font-bold uppercase tracking-widest text-sky-300">
                <Store className="w-3.5 h-3.5" />
                <span>Precios Mayoristas B2B · {DISTRIBUTOR_PROGRAM.badge}</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl xl:text-[42px] font-bold tracking-tight text-white leading-tight">
                {DISTRIBUTOR_PROGRAM.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {DISTRIBUTOR_PROGRAM.subtitle}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-200">
                <PackageCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  <strong className="text-white">Promoción Lanzamiento:</strong> 3 primeros socios con
                  Licencia Año 1 <strong className="text-emerald-300">GRATIS</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Ilustración Técnica 4: Flujo B2B Nacional Perú */}
          <DistributorPeruFlowIllustration />

          {/* 4 Beneficios B2B */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DISTRIBUTOR_PROGRAM.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-2"
              >
                <div className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-300 flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white">{b.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>

          {/* TABLA COMPARATIVA MAYORISTA B2B + MARGENES DE REFERENCIA */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            {/* Kits Mayoristas B2B */}
            <div className="xl:col-span-8 rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      1. Tarifario Mayorista de Kits (1er Año Incluido)
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      Precios B2B vs. Precio Público Sugerido y Rentabilidad Referencial
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-white/10 text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-sky-300" />
                    <span>Envíos a todo el Perú</span>
                  </span>
                </div>

                {/* Tabla Responsive */}
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                        <th className="py-3 pr-3 font-semibold">Plan / Kit</th>
                        <th className="py-3 px-3 text-right font-semibold">Mayorista B2B</th>
                        <th className="py-3 px-3 text-right font-semibold">Público Sugerido</th>
                        <th className="py-3 px-3 text-right font-semibold">Margen Bruto</th>
                        <th className="py-3 pl-3 text-right font-semibold">Margen Op. Est.*</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-sm">
                      {DISTRIBUTOR_PROGRAM.plans.map((p) => (
                        <tr key={p.id} className="hover:bg-white/[0.03] transition-colors">
                          <td className="py-4 pr-3">
                            <p className="font-bold text-white">{p.name}</p>
                            <p className="text-[11px] text-slate-400">{p.equipment}</p>
                          </td>
                          <td className="py-4 px-3 text-right font-extrabold text-sky-300">
                            {formatPEN(p.wholesalePrice)}
                          </td>
                          <td className="py-4 px-3 text-right font-semibold text-slate-200">
                            {formatPEN(p.suggestedPublicPrice)}
                          </td>
                          <td className="py-4 px-3 text-right font-bold text-white">
                            {formatPEN(p.grossMarginPerSale)}
                          </td>
                          <td className="py-4 pl-3 text-right font-extrabold text-emerald-400">
                            {formatPEN(p.estimatedOperatingMargin)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-[#0B0F17]/70 border border-white/10">
                  <p className="font-bold text-white mb-2">¿Qué incluye cada kit mayorista?</p>
                  <ul className="space-y-1.5 text-slate-300">
                    {DISTRIBUTOR_PROGRAM.kitIncludes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-2xl bg-[#0B0F17]/70 border border-white/10 flex flex-col justify-between gap-2 text-slate-300">
                  <div>
                    <p className="font-bold text-white mb-1.5">Condiciones Operativas</p>
                    <p className="leading-relaxed">{DISTRIBUTOR_PROGRAM.logisticsNote}</p>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-white/10">
                    *Margen operativo estimado por venta considerando instalación, movilidad y envío
                    individual con licencia vigente. Valores referenciales no garantizados.
                  </p>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Licencia + Renovaciones B2B */}
            <div className="xl:col-span-4 space-y-5 flex flex-col justify-between">
              {/* Licencia de Distribuidor */}
              <div className="rounded-3xl bg-white/[0.05] border border-sky-400/30 p-6 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  2. Licencia de Distribuidor
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">
                    {formatPEN(DISTRIBUTOR_PROGRAM.license.annualPrice)}
                  </span>
                  <span className="text-xs text-slate-300">/ año por distribuidor</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {DISTRIBUTOR_PROGRAM.license.billingNote}
                </p>
                <div className="space-y-2 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-100">
                    <strong className="text-emerald-300">Gratis Año 1 por volumen:</strong> compra
                    inicial de <strong>{DISTRIBUTOR_PROGRAM.license.freeMinUnits} dispositivos o más</strong>.
                  </div>
                  <div className="p-3 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-100">
                    <strong className="text-sky-300">Promoción de lanzamiento:</strong> los{' '}
                    <strong>primeros {DISTRIBUTOR_PROGRAM.license.launchPromoSlots} socios distribuidores</strong>{' '}
                    reciben el 1er año gratis sin mínimo de 5 equipos.
                  </div>
                  <p className="text-[11px] text-slate-400 pt-1">
                    {DISTRIBUTOR_PROGRAM.license.renewalNote}
                  </p>
                </div>
              </div>

              {/* Renovaciones B2B por vehículo */}
              <div className="rounded-3xl bg-white/[0.05] border border-white/10 p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  3. Renovaciones B2B por Vehículo (Año 2+)
                </span>
                <p className="text-[11px] text-slate-400 mt-1">
                  Conectividad + plataforma tras los 12 meses iniciales. Modalidad mensual o anual
                  (alternativas).
                </p>

                <div className="mt-4 divide-y divide-white/10 text-xs">
                  {DISTRIBUTOR_PROGRAM.plans.map((p) => (
                    <div key={`ren-${p.id}`} className="py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-white">{p.name}</p>
                        <p className="text-[10px] text-emerald-400 font-semibold">
                          Margen renov. anual*: {formatPEN(p.annualRenewalMarginPerVehicle)}/veh.
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-white">
                          {formatPEN(p.renewalMonthlyB2B)}/mes
                        </span>
                        <span className="text-slate-500 mx-1.5">o</span>
                        <span className="font-extrabold text-sky-300">
                          {formatPEN(p.renewalAnnualB2B)}/año
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-3">
                  *Margen anual por renovación antes de gastos administrativos y licencia anual de S/ 299.
                </p>
              </div>
            </div>
          </div>

          {/* CALCULADORA INTERACTIVA COMPLETA DE RENTABILIDAD B2B */}
          <DistributorCalculator />
        </div>
      </section>

      {/* =====================================================================
          9. PLATAFORMA Y APPS + MOCKUP DIBUJADO ESTILO APPLE
      ====================================================================== */}
      <section
        id="aplicaciones"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-t border-black/[0.06]"
      >
        <div className="w-full space-y-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              Experiencia Móvil y Consola Cloud
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Control limpio en Google Play, iPhone y Web.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Software propio desarrollado por Industrias CopAI con notificaciones Push prioritarias,
              coordenadas de doble precisión e interfaces diferenciadas para particulares, flotas y
              distribuidores.
            </p>
          </div>

          {/* Ilustración Técnica 5: Consola Web + iPhone Dibujados */}
          <PlatformDevicesMockup />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_CAPABILITIES.map((cap, idx) => {
              const icons = [Power, Shield, BellRing, Globe, Users, FileSpreadsheet];
              const IconComponent = icons[idx % icons.length];
              return (
                <div
                  key={cap.title}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-black/[0.07]"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#f5f5f7] flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#0066cc]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#1d1d1f]">{cap.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. PREGUNTAS FRECUENTES Y CONTACTO COMERCIAL DIRECTO
      ====================================================================== */}
      <section
        id="contacto"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white border-t border-black/[0.06]"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Respuestas claras para clientes y distribuidores.
            </h2>

            <div className="mt-7 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#1d1d1f]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6e6e73] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#0066cc]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0066cc]">
                Atención Comercial Nacional
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                Solicita información o únete como distribuidor
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6e6e73]">
                Envíanos tu consulta directa por{' '}
                <strong className="text-[#1d1d1f]">WhatsApp</strong> o a{' '}
                <strong className="text-[#1d1d1f]">{BRAND_CONFIG.contactEmail}</strong>.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">
                    Tipo de solicitud
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Cliente Final (B2C)', 'Socio Distribuidor (B2B)'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQuoteType(opt)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                          quoteType === opt
                            ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                            : 'bg-white text-[#1d1d1f] border-black/10 hover:bg-black/5'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Tu nombre o empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Carlos Quispe / Transportes..."
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Vehículo(s) o volumen de kits
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. 1 Hilux Seguridad Plus / Pack 5 kits distribuidor..."
                    value={quoteVehicleDesc}
                    onChange={(e) => setQuoteVehicleDesc(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Ciudad o región (Perú)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Lima, Arequipa, Juliaca, Cusco, Trujillo..."
                    value={quoteCity}
                    onChange={(e) => setQuoteCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(buildDirectContactText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar por WhatsApp ({BRAND_CONFIG.whatsappDisplay})</span>
                  </a>

                  <a
                    href={buildMailtoUrl(
                      `Consulta ${quoteType} — ${quoteName || 'Industrias CopAI Web'}`,
                      buildDirectContactText()
                    )}
                    className="w-full py-3 rounded-full bg-white hover:bg-black/5 text-[#1d1d1f] border border-black/15 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#0066cc]" />
                    <span>Enviar al correo ({BRAND_CONFIG.contactEmail})</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. FOOTER MINIMALISTA ESTILO APPLE
      ====================================================================== */}
      <footer className="w-full bg-[#f5f5f7] border-t border-black/[0.08] py-10 px-4 sm:px-8 lg:px-14 xl:px-20">
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-black/[0.07]">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-copai.png"
              alt="Industrias CopAI"
              className="h-8 w-auto object-contain"
            />
            <span className="text-xs text-[#6e6e73]">
              | Tecnología GPS 4G y Red Nacional de Distribuidores
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6e6e73]">
            <a href="#vehiculos" className="hover:text-[#1d1d1f]">Vehículos</a>
            <a href="#tecnologia" className="hover:text-[#1d1d1f]">Equipos 4G</a>
            <a href="#planes" className="hover:text-[#1d1d1f]">Planes B2C</a>
            <a href="#servicios" className="hover:text-[#1d1d1f]">Servicios</a>
            <a href="#socios" className="hover:text-[#1d1d1f] font-semibold text-[#0066cc]">
              Socios B2B
            </a>
            <a href="#calculadora-b2b" className="hover:text-[#1d1d1f]">Rentabilidad</a>
            <a href={`mailto:${BRAND_CONFIG.contactEmail}`} className="text-[#0066cc] hover:underline">
              {BRAND_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e6e73]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.companyName} · CopAI GPS ({BRAND_CONFIG.domain}).
            Todos los derechos reservados.
          </p>
          <p>
            Correo: <strong className="text-[#1d1d1f]">{BRAND_CONFIG.contactEmail}</strong> •
            WhatsApp: <strong className="text-[#1d1d1f]">{BRAND_CONFIG.whatsappDisplay}</strong>
          </p>
        </div>
      </footer>

      {/* =====================================================================
          MODAL INTERACTIVO DE COTIZACIÓN
      ====================================================================== */}
      {quoteModalProduct && (
        <div
          onClick={() => setQuoteModalProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#f5f5f7] border-b border-black/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                  Solicitud Comercial
                </span>
                <h4 className="font-bold text-base text-[#1d1d1f]">{quoteModalProduct.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalProduct(null)}
                className="p-2 rounded-full hover:bg-black/5 text-[#1d1d1f] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {quoteModalProduct.priceLabel && (
                <div className="p-3.5 rounded-2xl bg-[#f5f5f7] text-xs">
                  <span className="text-[#6e6e73] block">Tarifa de referencia:</span>
                  <span className="font-bold text-[#1d1d1f] text-sm">
                    {quoteModalProduct.priceLabel}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Tu nombre o empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Carlos / Empresa..."
                    value={modalCustomerName}
                    onChange={(e) => setModalCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Cantidad estimada
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={modalUnitsCount}
                    onChange={(e) =>
                      setModalUnitsCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                  Vehículo(s) o detalle (opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Toyota Hilux / Sprinter / Ciudad..."
                  value={modalVehicleDetails}
                  onChange={(e) => setModalVehicleDetails(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(buildModalQuoteText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar por WhatsApp</span>
                </a>

                <a
                  href={buildMailtoUrl(`Cotización: ${quoteModalProduct.title}`, buildModalQuoteText())}
                  className="w-full py-3 px-4 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4 text-[#0066cc]" />
                  <span>Enviar a {BRAND_CONFIG.contactEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          LIGHTBOX PARA AMPLIAR EQUIPOS TELTONIKA
      ====================================================================== */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between">
              <div>
                <h4 className="font-bold text-base text-[#1d1d1f]">{lightboxImage.modelTitle}</h4>
                <p className="text-xs text-[#6e6e73]">{lightboxImage.referenceCode}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-full hover:bg-[#f5f5f7] text-[#1d1d1f] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-[#f5f5f7] flex items-center justify-center">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.modelTitle}
                className="max-h-[78vh] w-auto object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
