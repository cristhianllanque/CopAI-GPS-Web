import React, { useState } from 'react';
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
  Info,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  HERO_COMMERCIAL_HIGHLIGHTS,
  COMMERCIAL_CATEGORIES,
  B2C_AUTO_PLANS,
  B2C_MOTO_PLANS,
  VALIDATED_HARDWARE_MODELS,
  DISTRIBUTOR_PROGRAM,
  ENTERPRISE_ADDON_SERVICES,
  SECURITY_LAYERS,
  PLATFORM_CAPABILITIES,
  FAQ_ITEMS,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from './config/catalogConfig';
import { formatPEN } from './utils/pricingCalculators';
import {
  SatelliteEcosystemDiagram,
  VehicleShieldBlueprint,
  SafeImmobilizerDiagram,
  DistributorPeruFlowIllustration,
  PlatformDevicesMockup,
} from './components/TechIllustrations';
import B2CConfigurator from './components/B2CConfigurator';
import DistributorCalculator from './components/DistributorCalculator';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero interactivo por categoría comercial (4 categorías)
  const [heroCategoryIndex, setHeroCategoryIndex] = useState(1);

  // Tipo de vehículo preseleccionado para el configurador B2C
  const [configuratorVehicleType, setConfiguratorVehicleType] = useState('auto');

  // Filtro visual en tarjetas de Planes Públicos B2C ('autos' | 'motos')
  const [b2cPlansTab, setB2cPlansTab] = useState('autos');

  // Pestaña en sección de hardware
  const [hardwareTab, setHardwareTab] = useState('especificaciones');

  // Pestaña informativa de modalidades B2B ('ambas' | 'esencial' | 'kit')
  const [b2bModeView, setB2bModeView] = useState('ambas');

  // Acordeón FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Lightbox hardware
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

  const activeHeroCategory = COMMERCIAL_CATEGORIES[heroCategoryIndex] || COMMERCIAL_CATEGORIES[1];

  const openProductQuoteModal = (item) => {
    setQuoteModalProduct(item);
    setModalVehicleDetails(item.defaultVehicle || '');
    setModalUnitsCount(1);
  };

  const buildModalQuoteText = () => {
    if (!quoteModalProduct) return '';
    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo solicitar información y cotización:`,
      `• Producto / Plan: ${quoteModalProduct.title}`,
      quoteModalProduct.priceLabel ? `• Tarifa de referencia: ${quoteModalProduct.priceLabel}` : null,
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
      quoteVehicleDesc ? `• Vehículo(s) o requerimiento: ${quoteVehicleDesc}` : null,
      quoteCity ? `• Ciudad / Región: ${quoteCity}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const navLinks = [
    { href: '#categorias', label: 'Categorías' },
    { href: '#configurador-b2c', label: 'Configurador' },
    { href: '#planes', label: 'Planes B2C' },
    { href: '#empresas', label: 'Empresas' },
    { href: '#tecnologia', label: 'Equipos 4G' },
    { href: '#socios', label: 'Distribuidores B2B', highlight: true },
    { href: '#calculadora-b2b', label: 'Simulador B2B' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const enterprisePlan = B2C_AUTO_PLANS.find((p) => p.id === 'empresarial');

  return (
    <div className="min-h-screen w-full bg-white text-[#1d1d1f] overflow-x-hidden">
      {/* =====================================================================
          1. NAVEGACIÓN MINIMALISTA ESTILO APPLE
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

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-[#1d1d1f]/80">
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

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href="#socios"
              className="px-4 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-semibold transition-all"
            >
              Distribuidores B2B
            </a>
            <a
              href="#configurador-b2c"
              className="px-4 py-2 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs font-semibold transition-all"
            >
              Armar mi Plan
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
          2. HERO COMERCIAL CON HIGHLIGHTS OFICIALES + ARQUITECTURA DIBUJADA
      ====================================================================== */}
      <section className="w-full pt-8 pb-16 sm:pt-12 sm:pb-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Izquierda */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-xs font-medium text-[#1d1d1f]">
              <span className="w-2 h-2 rounded-full bg-[#0066cc]" />
              <span>Industrias CopAI · Todos los planes incluyen los primeros 12 meses</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-bold tracking-tight text-[#1d1d1f] leading-[1.06]">
              Rastreo GPS 4G flexible.{' '}
              <span className="text-[#0066cc]">Hecho para tu vehículo y negocio.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
              Equipos originales <strong className="text-[#1d1d1f]">Teltonika 4G</strong>,{' '}
              configuración modular de <strong className="text-[#1d1d1f]">Botón SOS</strong> e{' '}
              <strong className="text-[#1d1d1f]">inmovilización segura</strong> independientes,
              cobertura nacional y un programa de distribuidores con dos modalidades flexibles.
            </p>

            {/* 4 Mensajes Comerciales Destacados Obligatorios (Sección 11) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {HERO_COMMERCIAL_HIGHLIGHTS.map((hl) => (
                <a
                  key={hl.id}
                  href={hl.href}
                  onClick={() => {
                    if (hl.id === 'motos') setConfiguratorVehicleType('moto');
                    if (hl.id === 'autos' || hl.id === 'seguridad') setConfiguratorVehicleType('auto');
                  }}
                  className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                    hl.accent
                      ? 'bg-[#0B0F17] text-white border-[#0B0F17] hover:bg-slate-900'
                      : 'bg-[#f5f5f7] text-[#1d1d1f] border-black/[0.06] hover:bg-[#ebebf0]'
                  }`}
                >
                  <span
                    className={`text-[11px] font-medium leading-snug ${
                      hl.accent ? 'text-slate-300' : 'text-[#6e6e73]'
                    }`}
                  >
                    {hl.label}
                  </span>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span
                      className={`text-xl font-extrabold tracking-tight ${
                        hl.accent ? 'text-sky-400' : 'text-[#1d1d1f]'
                      }`}
                    >
                      {hl.priceText}
                    </span>
                    <span
                      className={`text-[10px] font-semibold ${
                        hl.accent ? 'text-emerald-300' : 'text-[#0066cc]'
                      }`}
                    >
                      {hl.sublabel}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#configurador-b2c"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-sm font-semibold transition-all shadow-xs"
              >
                <span>Configurar mi Plan</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#socios"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-sm font-semibold transition-all"
              >
                <Store className="w-4 h-4 text-[#0066cc]" />
                <span>Ser Distribuidor</span>
              </a>
            </div>
          </div>

          {/* Derecha: Showcase Interactivo de las 4 Categorías */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap gap-2">
              {COMMERCIAL_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setHeroCategoryIndex(idx)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    heroCategoryIndex === idx
                      ? 'bg-[#1d1d1f] text-white'
                      : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.07] overflow-hidden shadow-xs">
              <div className="relative aspect-[16/9] bg-white overflow-hidden">
                <img
                  key={activeHeroCategory.image}
                  src={activeHeroCategory.image}
                  alt={activeHeroCategory.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-bold px-3.5 py-1.5 rounded-full border border-black/10">
                    {activeHeroCategory.badge}
                  </span>
                  <span className="bg-[#1d1d1f]/90 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                    {activeHeroCategory.specNote}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-black/10 flex flex-wrap items-center gap-2.5 text-xs shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-[#1d1d1f]">{activeHeroCategory.recommendedText}</span>
                </div>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="space-y-1 max-w-xl">
                  <p className="text-xs font-semibold text-[#0066cc]">
                    {activeHeroCategory.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                    {activeHeroCategory.description}
                  </p>
                </div>
                <a
                  href={activeHeroCategory.ctaHref}
                  onClick={() => {
                    if (activeHeroCategory.defaultConfigVehicle) {
                      setConfiguratorVehicleType(activeHeroCategory.defaultConfigVehicle);
                    }
                  }}
                  className="shrink-0 px-6 py-3 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all text-center"
                >
                  Explorar categoría
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ilustración Técnica 1 */}
        <div className="mt-12">
          <SatelliteEcosystemDiagram />
        </div>
      </section>

      {/* =====================================================================
          3. CUATRO CATEGORÍAS COMERCIALES OFICIALES (Sección 2)
      ====================================================================== */}
      <section
        id="categorias"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-y border-black/[0.06]"
      >
        <div className="w-full">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              4 Líneas Comerciales Claras
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Elige según tus funcionalidades, no por prejuicios del vehículo.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Organizamos nuestro catálogo en cuatro categorías transparentes. Una minivan de 16
              pasajeros puede contratar planes Personal, SOS, Plus o Total sin clasificarse
              automáticamente como cliente empresarial.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {COMMERCIAL_CATEGORIES.map((cat) => {
              const isB2B = cat.id === 'socios_distribuidores';
              return (
                <div
                  key={cat.id}
                  className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-md ${
                    isB2B
                      ? 'bg-[#0B0F17] text-white border border-sky-400/35'
                      : 'bg-white text-[#1d1d1f] border border-black/[0.07]'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#f5f5f7] overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span
                        className={`absolute top-3 left-3 text-[11px] font-bold px-3 py-1 rounded-full border ${
                          isB2B
                            ? 'bg-[#0B0F17]/90 text-sky-300 border-sky-400/40'
                            : 'bg-white/95 text-[#1d1d1f] border-black/10'
                        }`}
                      >
                        {cat.badge}
                      </span>
                    </div>

                    <div className="p-6">
                      <p
                        className={`text-[11px] font-semibold ${
                          isB2B ? 'text-sky-300' : 'text-[#0066cc]'
                        }`}
                      >
                        {cat.subtitle}
                      </p>
                      <h3 className="mt-1 text-lg sm:text-xl font-bold">{cat.title}</h3>
                      <p
                        className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                          isB2B ? 'text-slate-300' : 'text-[#6e6e73]'
                        }`}
                      >
                        {cat.description}
                      </p>

                      <ul
                        className={`mt-4 pt-3.5 border-t space-y-1.5 ${
                          isB2B ? 'border-white/10' : 'border-black/[0.06]'
                        }`}
                      >
                        {cat.examples.map((ex) => (
                          <li key={ex} className="text-xs flex items-start gap-2 font-medium">
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isB2B ? 'text-emerald-400' : 'text-[#0066cc]'
                              }`}
                            />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className={`p-5 border-t space-y-2.5 ${
                      isB2B
                        ? 'bg-white/[0.03] border-white/10'
                        : 'bg-[#fafafa] border-black/[0.06]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        isB2B ? 'text-emerald-300' : 'text-[#1d1d1f]'
                      }`}
                    >
                      {cat.recommendedText}
                    </p>
                    <a
                      href={cat.ctaHref}
                      onClick={() => {
                        if (cat.defaultConfigVehicle) {
                          setConfiguratorVehicleType(cat.defaultConfigVehicle);
                        }
                      }}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                        isB2B
                          ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold'
                          : 'bg-[#1d1d1f] hover:bg-black text-white'
                      }`}
                    >
                      <span>{isB2B ? 'Ver Modalidades B2B' : 'Configurar / Ver Planes'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CONFIGURADOR INTERACTIVO B2C + PLANES PÚBLICOS B2C (Secciones 3 y 4)
      ====================================================================== */}
      <section
        id="planes"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7]"
      >
        <div className="w-full space-y-12">
          {/* Configurador Modular Interactivo B2C */}
          <B2CConfigurator initialVehicleType={configuratorVehicleType} />

          {/* Tabla & Tarjetas Oficiales B2C */}
          <div className="pt-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0066cc]/10 text-[#0066cc] text-[11px] font-bold uppercase tracking-widest">
                  <span>Precios Públicos B2C · Clientes Finales</span>
                </div>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                  Tarifas claras con los primeros 12 meses incluidos.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
                  Todos los precios iniciales incluyen equipo GPS, instalación estándar compatible,
                  configuración, SIM IoT y acceso a plataforma web y móvil durante el primer año.
                </p>
              </div>

              {/* Switcher Autos vs Motos */}
              <div className="inline-flex p-1 rounded-full bg-white border border-black/[0.08] self-start lg:self-auto shadow-2xs">
                {[
                  { id: 'autos', label: 'Autos y Transporte (5 planes)' },
                  { id: 'motos', label: 'Motocicletas y Mototaxis (4 planes)' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setB2cPlansTab(t.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      b2cPlansTab === t.id
                        ? 'bg-[#1d1d1f] text-white'
                        : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tarjetas de la pestaña activa */}
            <div
              className={`mt-8 grid grid-cols-1 md:grid-cols-2 ${
                b2cPlansTab === 'autos' ? 'xl:grid-cols-5' : 'xl:grid-cols-4'
              } gap-4 items-stretch`}
            >
              {(b2cPlansTab === 'autos' ? B2C_AUTO_PLANS : B2C_MOTO_PLANS).map((plan) => {
                const msg = [
                  `Hola ${BRAND_CONFIG.companyName}, deseo cotizar el plan ${plan.name} (${plan.hardwareModel}):`,
                  `• Precio inicial (12 meses incluidos): ${formatPEN(plan.initialPrice)}`,
                  `• Renovación anual (desde 2do año): ${formatPEN(plan.annualRenewal)}/año`,
                ].join('\n');

                return (
                  <div
                    key={plan.id}
                    className={`rounded-3xl bg-white p-6 flex flex-col justify-between relative transition-all ${
                      plan.featured
                        ? 'border-2 border-[#0066cc] shadow-md'
                        : 'border border-black/[0.08] shadow-2xs'
                    }`}
                  >
                    {plan.highlightBadge && (
                      <span
                        className={`absolute -top-3 left-5 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          plan.featured ? 'bg-[#0066cc] text-white' : 'bg-[#1d1d1f] text-white'
                        }`}
                      >
                        {plan.highlightBadge}
                      </span>
                    )}

                    <div>
                      <span className="text-[11px] font-semibold text-[#0066cc]">{plan.tag}</span>
                      <h3 className="mt-1 text-xl font-bold text-[#1d1d1f]">{plan.name}</h3>
                      <p className="text-[11px] font-medium text-[#6e6e73]">{plan.hardwareModel}</p>

                      <div className="mt-4 p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.05]">
                        <span className="text-[11px] text-[#6e6e73] block">
                          Precio inicial (12 meses incl.)
                        </span>
                        <span className="text-3xl font-extrabold text-[#1d1d1f] block mt-0.5">
                          {formatPEN(plan.initialPrice)}
                        </span>
                        <div className="mt-2.5 pt-2.5 border-t border-black/[0.08] flex items-center justify-between text-xs">
                          <span className="text-[#6e6e73]">Renovación anual:</span>
                          <span className="font-bold text-[#0066cc]">
                            {formatPEN(plan.annualRenewal)} / año
                          </span>
                        </div>
                      </div>

                      {/* Badges rápidos SOS / Inmovilización */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            plan.includesSos
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : 'bg-[#f5f5f7] text-[#6e6e73]'
                          }`}
                        >
                          {plan.includesSos ? '✓ Botón SOS' : 'Sin SOS'}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            plan.includesImmobilizer
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-[#f5f5f7] text-[#6e6e73]'
                          }`}
                        >
                          {plan.includesImmobilizer ? '✓ Inmovilización Segura' : 'Sin Bloqueo'}
                        </span>
                      </div>

                      <p className="mt-3 text-xs text-[#6e6e73] leading-relaxed">{plan.summary}</p>

                      <ul className="mt-4 space-y-2">
                        {plan.features.map((f) => (
                          <li key={f} className="text-xs text-[#1d1d1f] flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-black/[0.06] space-y-2">
                      <a
                        href={buildWhatsAppUrl(msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                          plan.featured
                            ? 'bg-[#0066cc] hover:bg-[#0055b3] text-white'
                            : 'bg-[#1d1d1f] hover:bg-black text-white'
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Cotizar {plan.name}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          openProductQuoteModal({
                            title: `Plan ${plan.name} (${plan.hardwareModel})`,
                            priceLabel: `${formatPEN(plan.initialPrice)} inicial (12 meses) · Renovación ${formatPEN(plan.annualRenewal)}/año`,
                            defaultVehicle:
                              b2cPlansTab === 'motos'
                                ? 'Motocicleta / Mototaxi'
                                : plan.id === 'empresarial'
                                ? 'Flota Empresarial'
                                : 'Auto / Camioneta / Minivan',
                          })
                        }
                        className="w-full py-2 px-3 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs font-medium cursor-pointer transition-colors"
                      >
                        Más opciones / Correo
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tabla Comparativa Resumida Autos & Motos */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-white border border-black/[0.07] p-6">
                <h3 className="text-base font-bold text-[#1d1d1f] mb-3">
                  Resumen B2C · Autos, Camionetas, Taxis y Minivanes
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/10 text-[#6e6e73] uppercase text-[10px]">
                        <th className="py-2 pr-2">Plan</th>
                        <th className="py-2 px-2">SOS</th>
                        <th className="py-2 px-2">Bloqueo Seguro</th>
                        <th className="py-2 px-2 text-right">Inicial (12m)</th>
                        <th className="py-2 pl-2 text-right">Renov. Anual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {B2C_AUTO_PLANS.map((p) => (
                        <tr key={`t-${p.id}`}>
                          <td className="py-2.5 pr-2 font-bold text-[#1d1d1f]">{p.name}</td>
                          <td className="py-2.5 px-2">{p.includesSos ? '✓ Sí' : '—'}</td>
                          <td className="py-2.5 px-2">{p.includesImmobilizer ? '✓ Sí' : '—'}</td>
                          <td className="py-2.5 px-2 text-right font-extrabold text-[#1d1d1f]">
                            {formatPEN(p.initialPrice)}
                          </td>
                          <td className="py-2.5 pl-2 text-right font-bold text-[#0066cc]">
                            {formatPEN(p.annualRenewal)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-black/[0.07] p-6">
                <h3 className="text-base font-bold text-[#1d1d1f] mb-3">
                  Resumen B2C · Motocicletas y Mototaxis
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/10 text-[#6e6e73] uppercase text-[10px]">
                        <th className="py-2 pr-2">Plan</th>
                        <th className="py-2 px-2">SOS</th>
                        <th className="py-2 px-2">Bloqueo Seguro</th>
                        <th className="py-2 px-2 text-right">Inicial (12m)</th>
                        <th className="py-2 pl-2 text-right">Renov. Anual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {B2C_MOTO_PLANS.map((p) => (
                        <tr key={`tm-${p.id}`}>
                          <td className="py-2.5 pr-2 font-bold text-[#1d1d1f]">{p.name}</td>
                          <td className="py-2.5 px-2">{p.includesSos ? '✓ Sí' : '—'}</td>
                          <td className="py-2.5 px-2">{p.includesImmobilizer ? '✓ Sí' : '—'}</td>
                          <td className="py-2.5 px-2 text-right font-extrabold text-[#1d1d1f]">
                            {formatPEN(p.initialPrice)}
                          </td>
                          <td className="py-2.5 pl-2 text-right font-bold text-[#0066cc]">
                            {formatPEN(p.annualRenewal)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[11px] text-[#6e6e73]">
                  En motocicletas se considera protección contra humedad y condiciones ambientales,
                  así como validación técnica previa de SOS e inmovilización según modelo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. PLAN EMPRESARIAL Y SERVICIOS EMPRESARIALES ADICIONALES (Sección 10)
      ====================================================================== */}
      <section
        id="empresas"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white border-t border-black/[0.06]"
      >
        <div className="w-full space-y-10">
          {/* Bloque Plan Empresarial vs Seguridad Total */}
          <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1d1d1f] text-white text-[11px] font-bold uppercase tracking-widest">
                <Building2 className="w-3.5 h-3.5" />
                <span>Empresas y Flotas Vehiculares · Teltonika FMC130</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Plan Empresarial: control corporativo real para tu flota.
              </h2>
              <p className="text-sm sm:text-base text-[#6e6e73] leading-relaxed">
                ¿En qué se diferencia <strong>Empresarial (S/ 1,300)</strong> de{' '}
                <strong>Seguridad Total (S/ 1,100)</strong>? Además de incluir el terminal
                industrial <strong>Teltonika FMC130</strong> (12 pines, 12V/24V nativo), suma las
                capacidades reales de administración empresarial: gestión multi-flota, permisos por
                rol (<strong>Gerente</strong>, <strong>Operador</strong> y{' '}
                <strong>Propietario individual</strong> por unidad), auditoría completa de alertas y
                reportes consolidados en Excel y PDF.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                {enterprisePlan.features.map((f) => (
                  <div
                    key={f}
                    className="flex items-start gap-2 p-3 rounded-2xl bg-white border border-black/[0.06] font-medium text-[#1d1d1f]"
                  >
                    <Check className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 space-y-5 shadow-xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                  Tarifa Oficial por Vehículo
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#1d1d1f]">
                    {formatPEN(enterprisePlan.initialPrice)}
                  </span>
                  <span className="text-xs text-[#6e6e73] font-medium">inicial · 12 meses incl.</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#0066cc]">
                  Renovación anual: {formatPEN(enterprisePlan.annualRenewal)} por vehículo
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#f5f5f7] text-xs text-[#6e6e73] space-y-1.5">
                <p className="font-bold text-[#1d1d1f]">Equipo principal: Teltonika FMC130 4G</p>
                <p>
                  Incluye rastreo 4G, botón SOS físico, inmovilización segura sujeta a
                  compatibilidad eléctrica, instalación estándar, SIM IoT y consola empresarial por 12
                  meses.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openProductQuoteModal({
                    title: 'Plan Empresarial (Teltonika FMC130)',
                    priceLabel: `${formatPEN(enterprisePlan.initialPrice)} inicial · Renovación ${formatPEN(enterprisePlan.annualRenewal)}/año`,
                    defaultVehicle: 'Flota Corporativa / Camiones / Transporte',
                  })
                }
                className="w-full py-3.5 px-5 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-sm font-semibold cursor-pointer transition-all"
              >
                Solicitar Cotización Empresarial
              </button>
            </div>
          </div>

          {/* 4 Servicios Empresariales Adicionales */}
          <div>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Servicios Empresariales Adicionales
              </p>
              <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-[#1d1d1f]">
                Complementos disponibles para empresas.
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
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

                      <h4 className="mt-4 text-lg font-bold text-[#1d1d1f]">{svc.title}</h4>
                      <div className="mt-2 flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-[#0066cc]">
                          {svc.priceLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#6e6e73]">
                          {svc.priceUnit}
                        </span>
                      </div>
                      <p className="mt-3 text-xs text-[#6e6e73] leading-relaxed">
                        {svc.description}
                      </p>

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
        </div>
      </section>

      {/* =====================================================================
          6. EQUIPOS GPS VALIDADOS (TELTONIKA) + INMOVILIZACIÓN SEGURA (Secciones 5 y 12)
      ====================================================================== */}
      <section
        id="tecnologia"
        className="w-full py-16 sm:py-22 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-t border-black/[0.06]"
      >
        <div className="w-full space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Hardware Validado • Teltonika Telematics (Lituania)
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Equipos validados en integración, conectividad y seguridad.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73] max-w-3xl">
                Teltonika es nuestra marca principal validada en producción. Toda función de SOS e
                inmovilización segura se verifica por modelo de equipo y compatibilidad eléctrica de
                cada vehículo antes de su entrega comercial.
              </p>
            </div>

            <div className="inline-flex p-1 rounded-full bg-white border border-black/[0.07] self-start">
              {[
                { id: 'especificaciones', label: 'Ficha Técnica' },
                { id: 'compatibilidad', label: 'Seguridad y Compatibilidad' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHardwareTab(t.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    hardwareTab === t.id
                      ? 'bg-[#1d1d1f] text-white'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {VALIDATED_HARDWARE_MODELS.map((hw) => (
              <div
                key={hw.id}
                className="rounded-3xl bg-white border border-black/[0.07] overflow-hidden flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0066cc] bg-[#f5f5f7] px-3.5 py-1 rounded-full border border-black/[0.06]">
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
                              ? 'B2C Motos desde S/ 550 · Autos desde S/ 750 · B2B Esencial S/ 260'
                              : 'Plan Empresarial S/ 1,300 · B2B Esencial S/ 320 / Kit S/ 550',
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
                    className="mt-6 relative rounded-2xl overflow-hidden bg-[#f5f5f7] border border-black/[0.06] cursor-zoom-in group"
                  >
                    <img
                      src={hw.image}
                      alt={hw.modelTitle}
                      className="w-full h-auto object-contain max-h-[360px] mx-auto group-hover:scale-[1.01] transition-transform duration-300"
                    />
                    <button
                      type="button"
                      className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-medium px-3 py-1.5 rounded-full border border-black/10 inline-flex items-center gap-1.5"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#0066cc]" />
                      <span>Ampliar</span>
                    </button>
                  </div>

                  <div className="mt-5 p-3.5 rounded-2xl bg-[#f5f5f7] text-xs text-[#1d1d1f]">
                    <span className="font-semibold text-[#0066cc]">Aplicación recomendada: </span>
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
                    <div className="mt-5 p-5 rounded-2xl bg-[#f5f5f7] space-y-3 text-xs sm:text-sm text-[#1d1d1f]">
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                        <p>{hw.environmentalNote}</p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Cpu className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                        <p>
                          Las funciones de <strong>botón SOS</strong> e{' '}
                          <strong>inmovilización segura</strong> se validan técnicamente antes de
                          habilitarse en cada vehículo.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <SafeImmobilizerDiagram />
        </div>
      </section>

      {/* =====================================================================
          7. SEGURIDAD ACTIVA 24/7 + BLUEPRINT CENITAL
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
                <span>Seguridad y Compatibilidad Vehicular</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Seis capas de seguridad diseñadas con rigor técnico.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Cada capa opera respetando la seguridad vial y eléctrica de tu vehículo:
                inmovilización segura, Anti-Jammer RF por hardware 24/7, Modo Resguardo 20 m,
                detección de choques/caídas, sabotaje de batería y botón SOS prioritario.
              </p>
            </div>
            <a
              href="#configurador-b2c"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B0F17] hover:bg-slate-200 text-xs sm:text-sm font-bold transition-all shrink-0"
            >
              <span>Armar mi plan ahora</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <VehicleShieldBlueprint />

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
          8. PROGRAMA DE SOCIOS DISTRIBUIDORES B2B (Secciones 6, 7, 8 y 9)
      ====================================================================== */}
      <section
        id="socios"
        className="w-full py-18 sm:py-24 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#070B12] text-white border-t border-white/10"
      >
        <div className="w-full space-y-10">
          {/* Cabecera B2B */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/35 text-[11px] font-bold uppercase tracking-widest text-sky-300">
                <Store className="w-3.5 h-3.5" />
                <span>Catálogo B2B Mayorista · {DISTRIBUTOR_PROGRAM.badge}</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl xl:text-[42px] font-bold tracking-tight text-white leading-tight">
                {DISTRIBUTOR_PROGRAM.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {DISTRIBUTOR_PROGRAM.subtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-100 shrink-0">
              <PackageCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Licencia <strong className="text-white">S/ 300/año</strong> ·{' '}
                <strong className="text-emerald-300">1er año GRATIS</strong> (3 primeros socios o ≥ 5 equipos)
              </span>
            </div>
          </div>

          <DistributorPeruFlowIllustration />

          {/* 4 Beneficios */}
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

          {/* Selector visual de Modalidades */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Dos modalidades de adquisición para socios
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                El distribuidor realiza la instalación. El envío nacional se cotiza por separado.
              </p>
            </div>
            <div className="inline-flex p-1 rounded-full bg-white/[0.06] border border-white/10">
              {[
                { id: 'ambas', label: 'Ver Ambas Modalidades' },
                { id: 'esencial', label: 'Modalidad A: Esencial' },
                { id: 'kit', label: 'Modalidad B: Kit Completo' },
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setB2bModeView(v.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    b2bModeView === v.id
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* MODALIDAD A + MODALIDAD B */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Modalidad A: Equipo Esencial */}
            {(b2bModeView === 'ambas' || b2bModeView === 'esencial') && (
              <div
                className={`${
                  b2bModeView === 'esencial' ? 'xl:col-span-12' : 'xl:col-span-5'
                } rounded-3xl bg-white/[0.05] border border-white/12 p-6 sm:p-7 space-y-5`}
              >
                <div className="pb-4 border-b border-white/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Para instaladores con materiales propios
                  </span>
                  <h4 className="text-xl font-bold text-white mt-0.5">
                    {DISTRIBUTOR_PROGRAM.essentialMode.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    {DISTRIBUTOR_PROGRAM.essentialMode.subtitle}
                  </p>
                </div>

                <div className="space-y-3">
                  {DISTRIBUTOR_PROGRAM.essentialMode.products.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 rounded-2xl bg-[#0B0F17] border border-white/10 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-base font-bold text-white">{prod.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{prod.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-2xl font-extrabold text-sky-300">
                          {formatPEN(prod.distributorPrice)}
                        </span>
                        <span className="block text-[10px] text-slate-400">por equipo</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 text-xs">
                  <p className="font-bold text-white">Incluye:</p>
                  <ul className="space-y-1.5 text-slate-300">
                    {DISTRIBUTOR_PROGRAM.essentialMode.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="pt-2 border-t border-white/10 text-[11px] text-amber-200/90 leading-relaxed">
                    <strong>No incluye:</strong> {DISTRIBUTOR_PROGRAM.essentialMode.excludes}
                  </p>
                </div>
              </div>
            )}

            {/* Modalidad B: Kit Completo */}
            {(b2bModeView === 'ambas' || b2bModeView === 'kit') && (
              <div
                className={`${
                  b2bModeView === 'kit' ? 'xl:col-span-12' : 'xl:col-span-7'
                } rounded-3xl bg-white/[0.05] border border-sky-400/30 p-6 sm:p-7 space-y-5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      Equipo Esencial + Accesorios Correspondientes
                    </span>
                    <h4 className="text-xl font-bold text-white mt-0.5">
                      {DISTRIBUTOR_PROGRAM.kitMode.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-white/10 text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-sky-300" />
                    <span>Envíos a todo el Perú</span>
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[520px] text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                        <th className="py-2.5 pr-2">Plan / Kit</th>
                        <th className="py-2.5 px-2">Equipo</th>
                        <th className="py-2.5 px-2 text-right">Precio Distribuidor</th>
                        <th className="py-2.5 pl-2 text-right">Público Sugerido</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {DISTRIBUTOR_PROGRAM.kitMode.products.map((p) => (
                        <tr key={p.id} className="hover:bg-white/[0.03]">
                          <td className="py-3 pr-2">
                            <p className="font-bold text-white">{p.name}</p>
                            <p className="text-[10px] text-slate-400">{p.accessoriesSummary}</p>
                          </td>
                          <td className="py-3 px-2 text-xs text-slate-300">{p.hardwareModel}</td>
                          <td className="py-3 px-2 text-right font-extrabold text-sky-300">
                            {formatPEN(p.distributorPrice)}
                          </td>
                          <td className="py-3 pl-2 text-right font-semibold text-white">
                            {formatPEN(p.suggestedPublicPrice)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Desglose accesorios por modalidad */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 text-[11px]">
                  {DISTRIBUTOR_PROGRAM.kitMode.accessoryTiers.map((t) => (
                    <div
                      key={t.tier}
                      className="p-3 rounded-xl bg-[#0B0F17]/80 border border-white/10"
                    >
                      <span className="font-bold text-sky-300 block">{t.tier}</span>
                      <span className="text-slate-300 leading-relaxed">{t.detail}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {DISTRIBUTOR_PROGRAM.kitMode.logisticsNote}
                </p>
              </div>
            )}
          </div>

          {/* LICENCIA PROFESIONAL B2B + TABLA DE RENOVACIONES B2B */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
            {/* Licencia Profesional B2B (Sección 7) */}
            <div className="xl:col-span-5 rounded-3xl bg-white/[0.05] border border-sky-400/30 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  Licencia Profesional B2B (Por Distribuidor)
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">
                    {formatPEN(DISTRIBUTOR_PROGRAM.license.annualPrice)}
                  </span>
                  <span className="text-xs text-slate-300">/ año por distribuidor</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {DISTRIBUTOR_PROGRAM.license.scopeDescription}
                </p>

                <div className="space-y-2.5 pt-2 text-xs">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-100">
                    <strong className="text-emerald-300 block">
                      Primer año GRATIS — 3 primeros distribuidores
                    </strong>
                    <span>
                      Para los primeros {DISTRIBUTOR_PROGRAM.license.launchPromoSlots} socios
                      registrados y aprobados.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-100">
                    <strong className="text-sky-300 block">
                      Primer año GRATIS — Compra inicial ≥ {DISTRIBUTOR_PROGRAM.license.freeMinUnits}{' '}
                      equipos
                    </strong>
                    <span>
                      Exoneración automática al iniciar con {DISTRIBUTOR_PROGRAM.license.freeMinUnits}{' '}
                      dispositivos o más.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-1.5 text-[11px] text-slate-300">
                <p className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                  <span>{DISTRIBUTOR_PROGRAM.license.billingNote}</span>
                </p>
                <p className="text-slate-400 pl-6">{DISTRIBUTOR_PROGRAM.license.renewalNote}</p>
              </div>
            </div>

            {/* Tabla Renovaciones B2B (Sección 8) */}
            <div className="xl:col-span-7 rounded-3xl bg-white/[0.05] border border-white/10 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Renovaciones B2B por Vehículo (Desde el 2do Año)
                  </span>
                  <h4 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                    Modalidad Mensual o Anual (Alternativas, no acumulativas)
                  </h4>
                </div>
                <span className="text-[11px] text-emerald-300 font-semibold">
                  Tras los primeros 12 meses incluidos
                </span>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[460px] text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="py-2.5 pr-2">Plan</th>
                      <th className="py-2.5 px-2 text-right">Mensual Socio</th>
                      <th className="py-2.5 px-2 text-right">Anual Socio</th>
                      <th className="py-2.5 pl-2 text-right">Anual Público</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {DISTRIBUTOR_PROGRAM.kitMode.products.map((p) => (
                      <tr key={`ren-${p.id}`} className="hover:bg-white/[0.03]">
                        <td className="py-2.5 pr-2 font-bold text-white">{p.name}</td>
                        <td className="py-2.5 px-2 text-right font-semibold text-slate-200">
                          {formatPEN(p.renewalMonthlyB2B)}
                        </td>
                        <td className="py-2.5 px-2 text-right font-extrabold text-sky-300">
                          {formatPEN(p.renewalAnnualB2B)}
                        </td>
                        <td className="py-2.5 pl-2 text-right font-semibold text-emerald-300">
                          {formatPEN(p.renewalAnnualPublic)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-[11px] text-slate-400">
                Las renovaciones de vehículos son independientes de la Licencia Profesional B2B
                anual (S/ 300 por distribuidor).
              </p>
            </div>
          </div>

          {/* SIMULADOR INTERACTIVO B2B (Sección 9) */}
          <DistributorCalculator />
        </div>
      </section>

      {/* =====================================================================
          9. PLATAFORMA Y APPS + MOCKUP DIBUJADO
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
              Software propio en Google Play, iPhone y Computadora.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Monitoreo fluido en tiempo real con notificaciones Push diferenciadas, precisión GPS
              64 bits y paneles diseñados para particulares, empresas y distribuidores.
            </p>
          </div>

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
          10. PREGUNTAS FRECUENTES Y CONTACTO DIRECTO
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
              Respuestas transparentes antes de elegir.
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
                Contacto Comercial · Perú
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                Cotiza tu instalación o postula como distribuidor
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6e6e73]">
                Atención directa por <strong className="text-[#1d1d1f]">WhatsApp</strong> o al
                correo <strong className="text-[#1d1d1f]">{BRAND_CONFIG.contactEmail}</strong>.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1.5">
                    Tipo de consulta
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
                    placeholder="Ej. Carlos Quispe / Taller / Flota..."
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Vehículo(s) o modalidad B2B de interés
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Moto Seguridad Plus / Minivan 16 pas. / 5 Equipos Esenciales..."
                    value={quoteVehicleDesc}
                    onChange={(e) => setQuoteVehicleDesc(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Ciudad o región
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
          11. FOOTER MINIMALISTA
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
              | Tecnología GPS 4G y Programa Nacional de Distribuidores
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6e6e73]">
            <a href="#categorias" className="hover:text-[#1d1d1f]">Categorías</a>
            <a href="#configurador-b2c" className="hover:text-[#1d1d1f]">Configurador</a>
            <a href="#planes" className="hover:text-[#1d1d1f]">Planes B2C</a>
            <a href="#empresas" className="hover:text-[#1d1d1f]">Empresas</a>
            <a href="#socios" className="hover:text-[#1d1d1f] font-semibold text-[#0066cc]">
              Distribuidores B2B
            </a>
            <a href="#calculadora-b2b" className="hover:text-[#1d1d1f]">Simulador B2B</a>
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
                  placeholder="Ej. Moto / Minivan 16 pas. / Flota / Ciudad..."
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
