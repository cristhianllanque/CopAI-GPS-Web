import React, { useState, useMemo } from 'react';
import {
  Smartphone,
  Check,
  ChevronRight,
  ChevronDown,
  Users,
  Navigation,
  BellRing,
  FileSpreadsheet,
  Signal,
  MessageCircle,
  Mail,
  Menu,
  X,
  ZoomIn,
  Clock,
  Globe,
  ShieldCheck,
  Shield,
  ShieldAlert,
  AlertOctagon,
  Unplug,
  Gauge,
  Cpu,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SECURITY_LAYERS,
  VEHICLE_CATEGORIES,
  PRICING_PLANS,
  EUROPEAN_HARDWARE,
  PLATFORM_CAPABILITIES,
  FAQ_ITEMS,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from './config/catalogConfig';

function formatPEN(amount) {
  return `S/ ${Number(amount).toLocaleString('es-PE')}`;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Selector interactivo del Hero (escenario principal a pantalla completa)
  const [heroVehicleIndex, setHeroVehicleIndex] = useState(0);

  // Filtro interactivo de la galería de vehículos
  const [activeVehicleFilter, setActiveVehicleFilter] = useState('todos');

  // Pestaña activa en cada tarjeta de hardware europeo
  const [hardwareTab, setHardwareTab] = useState('especificaciones');

  // Calculadora interactiva
  const [selectedPlanId, setSelectedPlanId] = useState('seguridad_plus');
  const [vehicleCount, setVehicleCount] = useState(1);
  const [selectedVehicleType, setSelectedVehicleType] = useState('Camioneta / Auto Particular');

  // Acordeón FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Lightbox para ampliar imagen de hardware
  const [lightboxImage, setLightboxImage] = useState(null);

  // Modal interactivo de cotización de producto (WhatsApp + Correo industriascopai@gmail.com)
  const [quoteModalProduct, setQuoteModalProduct] = useState(null);
  const [modalCustomerName, setModalCustomerName] = useState('');
  const [modalCustomerPhone, setModalCustomerPhone] = useState('');
  const [modalVehicleDetails, setModalVehicleDetails] = useState('');
  const [modalUnitsCount, setModalUnitsCount] = useState(1);

  // Formulario rápido de la sección final de contacto
  const [quoteName, setQuoteName] = useState('');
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

  const calculation = useMemo(() => {
    const count = Math.max(1, Math.min(100, Number(vehicleCount) || 1));
    const equipmentTotal = activePlan.equipmentAndInstallPrice * count;
    const annualServiceTotal = activePlan.annualServicePrice * count;
    const firstYearTotal = activePlan.firstYearTotal * count;
    const renewalAnnualTotal = activePlan.renewalAnnualPrice * count;
    return {
      count,
      equipmentTotal,
      annualServiceTotal,
      firstYearTotal,
      renewalAnnualTotal,
    };
  }, [activePlan, vehicleCount]);

  const calculatorSummaryText = useMemo(() => {
    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo cotizar el servicio ${activePlan.name}:`,
      `• Tipo de vehículo: ${selectedVehicleType}`,
      `• Cantidad de unidades: ${calculation.count} ${calculation.count === 1 ? 'vehículo' : 'vehículos'}`,
      `• Equipo Europeo 4G + Instalación: ${formatPEN(calculation.equipmentTotal)}`,
      `• Servicio Anual (SIM 4G + Plataforma): ${formatPEN(calculation.annualServiceTotal)}`,
      `• Total Primer Año: ${formatPEN(calculation.firstYearTotal)}`,
      `• Renovación desde 2do año: ${formatPEN(calculation.renewalAnnualTotal)}/año`,
      `Quedo atento(a) para coordinar disponibilidad e instalación.`,
    ].join('\n');
  }, [activePlan, selectedVehicleType, calculation]);

  const calculatorWhatsAppLink = useMemo(
    () => buildWhatsAppUrl(calculatorSummaryText),
    [calculatorSummaryText]
  );

  const calculatorEmailLink = useMemo(
    () =>
      buildMailtoUrl(
        `Cotización CopAI GPS — ${activePlan.name} (${calculation.count} ${
          calculation.count === 1 ? 'vehículo' : 'vehículos'
        })`,
        calculatorSummaryText
      ),
    [activePlan, calculation.count, calculatorSummaryText]
  );

  // Abrir modal interactivo cuando el usuario hace clic en "Cotizar" sobre un producto/vehículo/plan
  const openProductQuoteModal = (item) => {
    setQuoteModalProduct(item);
    setModalVehicleDetails(item.defaultVehicle || '');
    setModalUnitsCount(1);
  };

  const buildModalQuoteText = () => {
    if (!quoteModalProduct) return '';
    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo cotizar el siguiente producto del catálogo web:`,
      `• Producto / Plan: ${quoteModalProduct.title}`,
      quoteModalProduct.priceLabel ? `• Precio de referencia: ${quoteModalProduct.priceLabel}` : null,
      `• Cantidad de unidades: ${modalUnitsCount}`,
      modalCustomerName ? `• Nombre / Empresa: ${modalCustomerName}` : null,
      modalCustomerPhone ? `• Teléfono de contacto: ${modalCustomerPhone}` : null,
      modalVehicleDetails ? `• Vehículo(s): ${modalVehicleDetails}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildDirectContactText = () => {
    return [
      `Hola ${BRAND_CONFIG.companyName}, solicito información y cotización de GPS 4G:`,
      quoteName ? `• Nombre / Empresa: ${quoteName}` : null,
      quoteVehicleDesc ? `• Vehículo(s): ${quoteVehicleDesc}` : null,
      quoteCity ? `• Ciudad / Zona: ${quoteCity}` : null,
      `• Plan de interés: ${activePlan.name}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#1d1d1f] overflow-x-hidden">
      {/* =====================================================================
          1. BARRA DE NAVEGACIÓN ULTRA LIMPIA A PANTALLA COMPLETA
             (Sin "Iniciar Sesión" ni botones intrusivos arriba)
      ====================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-black/[0.07]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/images/logo-copai.png"
              alt="Industrias CopAI GPS"
              className="h-9 w-auto object-contain"
            />
            <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-widest text-[#0066cc] bg-[#0066cc]/[0.08] px-2.5 py-1 rounded-full">
              Catálogo Oficial 4G
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-medium text-[#1d1d1f]/80">
            <a href="#vehiculos" className="hover:text-[#0066cc] transition-colors">
              Vehículos Compatibles
            </a>
            <a href="#tecnologia" className="hover:text-[#0066cc] transition-colors">
              Equipos Europeos
            </a>
            <a href="#seguridad" className="hover:text-[#0066cc] transition-colors">
              Seguridad Activa
            </a>
            <a href="#planes" className="hover:text-[#0066cc] transition-colors">
              Planes y Precios
            </a>
            <a href="#calculadora" className="hover:text-[#0066cc] transition-colors">
              Calculadora
            </a>
            <a href="#aplicaciones" className="hover:text-[#0066cc] transition-colors">
              Apps Móviles
            </a>
            <a href="#preguntas" className="hover:text-[#0066cc] transition-colors">
              Preguntas y Contacto
            </a>
          </nav>

          {/* Indicador informativo limpio a la derecha (sin botón de login ni cotizar intrusivo) */}
          <div className="hidden xl:flex items-center gap-2 text-xs text-[#6e6e73]">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Cobertura Nacional 4G • 12V / 24V</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#1d1d1f] hover:bg-[#f5f5f7]"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menú móvil limpio */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-black/10 px-4 pt-3 pb-5 space-y-2">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <a
                href="#vehiculos"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Vehículos
              </a>
              <a
                href="#tecnologia"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Equipos Europeos
              </a>
              <a
                href="#planes"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Planes y Precios
              </a>
              <a
                href="#calculadora"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Calculadora
              </a>
              <a
                href="#aplicaciones"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Apps Móviles
              </a>
              <a
                href="#preguntas"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl bg-[#f5f5f7] text-[#1d1d1f]"
              >
                Contacto
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO INTERACTIVO A PANTALLA COMPLETA (FULL-WIDTH APPLE / TESLA)
      ====================================================================== */}
      <section className="w-full pt-8 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Columna Izquierda: Mensaje Claro + Selector Interactivo de Vehículos */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-xs font-medium text-[#1d1d1f]">
              <span className="w-2 h-2 rounded-full bg-[#0066cc]" />
              <span>Ingeniería GPS Europea 4G LTE • 5 Capas de Seguridad Activa</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight text-[#1d1d1f] leading-[1.06]">
              Rastreo satelital de alta precisión.{' '}
              <span className="text-[#0066cc]">Para todo vehículo.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
              Con <strong className="text-[#1d1d1f]">Modo Resguardo 20 m + Anti-Jammer</strong>,{' '}
              <strong className="text-[#1d1d1f]">Detección de Choques y Caídas</strong>,{' '}
              <strong className="text-[#1d1d1f]">Sabotaje de Batería</strong> y{' '}
              <strong className="text-[#1d1d1f]">Botón Físico SOS</strong>. Desde autos, camionetas
              y motos hasta minivanes Mercedes-Benz, Renault y camiones 24V.
            </p>

            {/* Selector Interactivo Rápido: El usuario hace clic y cambia la vista derecha en vivo */}
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73] mb-3">
                Explora por tipo de unidad (clic para previsualizar):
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
                          ? 'bg-[#0066cc] text-white shadow-xs'
                          : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                      }`}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Acciones principales de navegación hacia precios y catálogo */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#planes"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1d1d1f] hover:bg-black text-white text-sm font-semibold transition-all"
              >
                <span>Ver Planes y Precios</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#calculadora"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-sm font-medium transition-all"
              >
                <span>Calcular Presupuesto</span>
              </a>
            </div>

            {/* Distintivos de Aplicaciones Disponibles */}
            <div className="pt-4 border-t border-black/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Smartphone className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>App en Google Play</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Smartphone className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>Web App iPhone (iOS)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f5f5f7] font-medium text-[#1d1d1f]">
                <Globe className="w-4 h-4 text-[#0066cc] shrink-0" />
                <span>Consola Web 24/7</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Escenario Visual Interactivo a Pantalla Completa */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.07] overflow-hidden shadow-xs">
              <div className="relative aspect-[16/9] bg-white overflow-hidden">
                <img
                  key={activeHeroVehicle.image}
                  src={activeHeroVehicle.image}
                  alt={activeHeroVehicle.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Píldora superior de categoría y voltaje */}
                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-bold px-3.5 py-1.5 rounded-full border border-black/10 shadow-2xs">
                    {activeHeroVehicle.badge}
                  </span>
                  <span className="bg-[#1d1d1f]/90 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-full">
                    {activeHeroVehicle.voltageSpec}
                  </span>
                </div>

                {/* Píldora inferior de telemetría en tiempo real */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-black/10 flex flex-wrap items-center gap-3 text-xs shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-[#1d1d1f]">{activeHeroVehicle.title}</span>
                  <span className="text-[#6e6e73] hidden sm:inline">•</span>
                  <span className="text-[#0066cc] font-semibold">
                    {activeHeroVehicle.recommendedPlan}
                  </span>
                </div>
              </div>

              {/* Barra inferior interactiva del vehículo seleccionado con botón Cotizar */}
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="space-y-1 max-w-xl">
                  <p className="text-xs font-semibold text-[#0066cc]">
                    {activeHeroVehicle.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                    {activeHeroVehicle.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openProductQuoteModal({
                      title: `GPS 4G para ${activeHeroVehicle.title}`,
                      priceLabel: activeHeroVehicle.recommendedPlan,
                      defaultVehicle: activeHeroVehicle.examples[0] || activeHeroVehicle.title,
                    })
                  }
                  className="shrink-0 px-6 py-3 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
                >
                  Cotizar para este vehículo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CATÁLOGO COMPLETO DE VEHÍCULOS A PANTALLA COMPLETA (5 COLUMNAS EN XL)
      ====================================================================== */}
      <section
        id="vehiculos"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-y border-black/[0.06]"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Catálogo Universal • 10V a 30V DC
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Un sistema compatible con cada vehículo.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73] max-w-3xl">
                Selecciona tu categoría para revisar las unidades compatibles y solicitar una
                cotización directa a nuestro WhatsApp o correo oficial.
              </p>
            </div>

            {/* Filtros interactivos */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'todos', label: 'Ver Todos (5)' },
                { id: 'particulares', label: 'Autos y Camionetas' },
                { id: 'multifamiliar', label: 'Multi-Vehículo Familiar' },
                { id: 'minivanes', label: 'Minivanes Sprinter / Renault' },
                { id: 'camiones', label: 'Camiones y Tráileres' },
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

          {/* Grilla a pantalla completa: ocupa todo el ancho disponible */}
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

                {/* Pie de tarjeta con botón Cotizar producto */}
                <div className="p-5 bg-[#fafafa] border-t border-black/[0.06] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#6e6e73]">Recomendado:</span>
                    <span className="font-semibold text-[#1d1d1f]">{item.recommendedPlan}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openProductQuoteModal({
                        title: `Rastreo GPS 4G — ${item.title}`,
                        priceLabel: item.recommendedPlan,
                        defaultVehicle: item.examples[0] || item.title,
                      })
                    }
                    className="w-full py-2.5 px-4 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Cotizar este producto</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. EQUIPOS GPS DE ESTÁNDAR EUROPEO (INTERACTIVO + COTIZACIÓN DIRECTA)
      ====================================================================== */}
      <section
        id="tecnologia"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                Hardware Europeo Certificado • Lituania
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
                Tecnología GPS europea con los estándares más altos.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6e6e73] max-w-3xl">
                Terminales fabricados en Europa con soporte nativo para 12V y 24V, batería de
                respaldo interna y memoria offline de 128 MB para rutas sin cobertura celular.
              </p>
            </div>

            {/* Selector interactivo de vista técnica */}
            <div className="inline-flex p-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] self-start">
              {[
                { id: 'especificaciones', label: 'Ficha Técnica' },
                { id: 'beneficios', label: '¿Por qué Tecnología Europea?' },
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
            {EUROPEAN_HARDWARE.map((hw) => (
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
                      onClick={() => {
                        const personalPlan = PRICING_PLANS.find((p) => p.id === 'personal');
                        const plusPlan = PRICING_PLANS.find((p) => p.id === 'seguridad_plus');
                        const empPlan = PRICING_PLANS.find((p) => p.id === 'empresarial');
                        openProductQuoteModal({
                          title: `${hw.modelTitle} (${hw.referenceCode})`,
                          priceLabel:
                            hw.id === 'fmc920'
                              ? `Plan Personal — ${formatPEN(personalPlan?.firstYearTotal || 889)} (1er Año Completo)`
                              : `Seguridad Plus ${formatPEN(plusPlan?.firstYearTotal || 1039)} o Empresarial ${formatPEN(empPlan?.firstYearTotal || 1189)}`,
                          defaultVehicle: hw.idealFor,
                        });
                      }}
                      className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs font-semibold transition-all cursor-pointer shrink-0"
                    >
                      Cotizar este equipo
                    </button>
                  </div>

                  {/* Fotografía limpia del equipo con zoom */}
                  <div
                    onClick={() => setLightboxImage(hw)}
                    className="mt-6 relative rounded-2xl overflow-hidden bg-white border border-black/[0.06] cursor-zoom-in group"
                  >
                    <img
                      src={hw.image}
                      alt={hw.modelTitle}
                      className="w-full h-auto object-contain max-h-[390px] mx-auto group-hover:scale-[1.01] transition-transform duration-300"
                    />
                    <button
                      type="button"
                      className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-[#1d1d1f] text-xs font-medium px-3 py-1.5 rounded-full border border-black/10 inline-flex items-center gap-1.5 shadow-2xs"
                    >
                      <ZoomIn className="w-3.5 h-3.5 text-[#0066cc]" />
                      <span>Ampliar imagen</span>
                    </button>
                  </div>

                  <div className="mt-5 p-3.5 rounded-2xl bg-white border border-black/[0.05] text-xs text-[#1d1d1f]">
                    <span className="font-semibold text-[#0066cc]">Vehículos ideales: </span>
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
                          <strong>Protección Eléctrica Automotriz:</strong> Regulación nativa de 10V
                          a 30V DC que protege la batería de tu camioneta, moto o camión de 24V.
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <BellRing className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                        <p className="text-[#1d1d1f]">
                          <strong>Detección Instantánea de Sabotaje:</strong> Si cortan o
                          desconectan la batería principal, su batería interna envía la alerta
                          crítica con sirena a tu celular.
                        </p>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Cpu className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                        <p className="text-[#1d1d1f]">
                          <strong>Cero Pérdida de Ruta en Provincia:</strong> Guarda automáticamente
                          todo el trayecto en memoria flash cuando cruzas zonas sin cobertura y lo
                          sube al recuperar red 4G.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4B. 5 CAPAS DE SEGURIDAD ACTIVA (DIFERENCIADOR EXCLUSIVO COPAI GPS)
      ====================================================================== */}
      <section
        id="seguridad"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#0B0F17] text-white border-t border-white/10"
      >
        <div className="w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Protección Inteligente 24/7</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                5 alertas inteligentes que cuidan tu vehículo y a tu familia.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                No es solo un punto en el mapa. CopAI GPS combina sensores europeos de impacto,
                inclinación y corte eléctrico con vigilancia Anti-Jammer y notificaciones Push que
                suenan incluso con tu celular bloqueado.
              </p>
            </div>
            <a
              href="#planes"
              className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B0F17] hover:bg-slate-200 text-xs sm:text-sm font-bold transition-all shrink-0"
            >
              <span>Ver planes desde S/ 889</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {SECURITY_LAYERS.map((layer) => {
              const styleMap = {
                violet: {
                  Icon: Shield,
                  bg: 'linear-gradient(155deg, rgba(139, 92, 246, 0.24) 0%, rgba(19, 24, 36, 0.96) 65%)',
                  border: 'border-violet-400/40',
                  iconCls: 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/40',
                  badgeCls: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
                },
                fuchsia: {
                  Icon: AlertOctagon,
                  bg: 'linear-gradient(155deg, rgba(217, 70, 239, 0.25) 0%, rgba(19, 24, 36, 0.96) 65%)',
                  border: 'border-fuchsia-400/45',
                  iconCls: 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40',
                  badgeCls: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
                },
                orange: {
                  Icon: Unplug,
                  bg: 'linear-gradient(155deg, rgba(249, 115, 22, 0.24) 0%, rgba(19, 24, 36, 0.96) 65%)',
                  border: 'border-orange-400/40',
                  iconCls: 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/40',
                  badgeCls: 'text-orange-300 bg-orange-500/15 border-orange-400/30',
                },
                red: {
                  Icon: ShieldAlert,
                  bg: 'linear-gradient(155deg, rgba(239, 68, 68, 0.26) 0%, rgba(19, 24, 36, 0.96) 65%)',
                  border: 'border-red-400/45',
                  iconCls: 'bg-red-500/20 text-red-300 ring-1 ring-red-400/40',
                  badgeCls: 'text-red-300 bg-red-500/15 border-red-400/30',
                },
                amber: {
                  Icon: Gauge,
                  bg: 'linear-gradient(155deg, rgba(234, 179, 8, 0.22) 0%, rgba(19, 24, 36, 0.96) 65%)',
                  border: 'border-amber-400/40',
                  iconCls: 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40',
                  badgeCls: 'text-amber-300 bg-amber-400/15 border-amber-400/30',
                },
              };
              const st = styleMap[layer.accent] || styleMap.violet;
              const IconComp = st.Icon;
              return (
                <div
                  key={layer.id}
                  style={{ background: st.bg }}
                  className={`rounded-3xl p-5 border ${st.border} flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${st.iconCls}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${st.badgeCls}`}>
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
          5. PLANES Y PRECIOS TRANSPARENTES (A PANTALLA COMPLETA + WHATSAPP Y CORREO)
      ====================================================================== */}
      <section
        id="planes"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-t border-black/[0.06]"
      >
        <div className="w-full">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              Planes y Precios Oficiales
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Inversión clara. Sin cobros mensuales ocultos.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Elige el plan ideal para tu vehículo o flota. Puedes solicitar tu cotización formal
              tanto por <strong>WhatsApp</strong> como a nuestro correo{' '}
              <strong>{BRAND_CONFIG.contactEmail}</strong>.
            </p>
          </div>

          {/* Tarjetas de Planes ocupando todo el ancho */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const planMessage = [
                `Hola ${BRAND_CONFIG.companyName}, deseo contratar/cotizar el plan ${plan.name}:`,
                `• Equipo + Instalación: ${formatPEN(plan.equipmentAndInstallPrice)}`,
                `• Servicio Anual (SIM 4G + App): ${formatPEN(plan.annualServicePrice)}`,
                `• Total 1er Año: ${formatPEN(plan.firstYearTotal)} (${plan.priceUnitLabel})`,
                `• Renovación desde 2do año: ${formatPEN(plan.renewalAnnualPrice)}/año`,
              ].join('\n');

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    plan.featured
                      ? 'border-2 border-[#0066cc] shadow-lg relative'
                      : 'border border-black/[0.08] shadow-2xs'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3.5 left-6 bg-[#0066cc] text-white text-[11px] font-semibold uppercase tracking-wider px-4 py-1 rounded-full">
                      {plan.highlightBadge || 'Más Solicitado'}
                    </div>
                  )}

                  <div>
                    <span className="text-xs font-semibold text-[#0066cc]">{plan.tag}</span>
                    <h3 className="mt-1.5 text-2xl font-bold text-[#1d1d1f]">{plan.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-[#6e6e73]">{plan.hardwareCode}</p>
                    <p className="mt-3 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Bloque de Precio Principal */}
                    <div className="mt-5 p-5 rounded-2xl bg-[#f5f5f7] border border-black/[0.05]">
                      <span className="text-xs font-medium text-[#6e6e73] block">
                        Total 1er Año ({plan.priceUnitLabel})
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold tracking-tight text-[#1d1d1f]">
                          {formatPEN(plan.firstYearTotal)}
                        </span>
                        <span className="text-xs font-medium text-[#6e6e73]">pago único anual</span>
                      </div>

                      <div className="mt-4 pt-3 border-t border-black/[0.08] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[#6e6e73]">Equipo europeo + instalación:</span>
                          <span className="font-semibold text-[#1d1d1f]">
                            {formatPEN(plan.equipmentAndInstallPrice)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#6e6e73]">
                            Servicio anual (equiv. S/ {Number(plan.monthlyEquivalent).toFixed(2).replace(/\.00$/, '')}/mes):
                          </span>
                          <span className="font-semibold text-[#1d1d1f]">
                            {formatPEN(plan.annualServicePrice)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1 text-[#0066cc] font-semibold">
                          <span>Renovación desde el 2do año:</span>
                          <span>{formatPEN(plan.renewalAnnualPrice)} / año</span>
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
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

                  {/* Botones de Cotización del Producto (Modal Interactivo, WhatsApp y Correo) */}
                  <div className="mt-7 pt-5 border-t border-black/[0.06]">
                    <p className="text-[11px] text-[#6e6e73] leading-relaxed mb-4">
                      {plan.multiVehicleNote}
                    </p>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          openProductQuoteModal({
                            title: plan.name,
                            priceLabel: `${formatPEN(plan.firstYearTotal)} el 1er año (${formatPEN(
                              plan.equipmentAndInstallPrice
                            )} equipo + ${formatPEN(plan.annualServicePrice)} anual)`,
                            defaultVehicle:
                              plan.id === 'empresarial'
                                ? 'Flota de vehículos / Minivanes / Camiones'
                                : 'Camioneta / Auto Particular',
                          })
                        }
                        className={`w-full py-3 rounded-full text-center text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          plan.featured
                            ? 'bg-[#0066cc] hover:bg-[#0055b3] text-white'
                            : 'bg-[#1d1d1f] hover:bg-black text-white'
                        }`}
                      >
                        Cotizar {plan.shortName}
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
                          <span>Enviar Correo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tarjeta Familiar Multi-Vehículo */}
          <div className="mt-8 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#0066cc]">
                  Beneficio para Familias y Vehículos Particulares
                </span>
                <h3 className="mt-0.5 text-lg sm:text-xl font-bold text-[#1d1d1f]">
                  Hasta 3 usuarios familiares por cuenta y soporte multi-vehículo particular
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#6e6e73] max-w-4xl leading-relaxed">
                  ¿Quieres que tu esposo(a) o tus hijos también vean dónde está la camioneta, o
                  tienes 2 vehículos particulares en casa? En CopAI GPS puedes compartir el acceso
                  hasta con <strong className="text-[#1d1d1f]">3 usuarios familiares</strong> y
                  agrupar tus unidades particulares manteniendo la tarifa Personal o Seguridad Plus.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openProductQuoteModal({
                  title: 'Cuenta Multi-Vehículo Familiar (Hasta 3 Usuarios)',
                  priceLabel: 'Tarifa Preferencial Personal / Seguridad Plus',
                  defaultVehicle: '2 Vehículos Particulares + 3 Accesos Familiares',
                })
              }
              className="w-full lg:w-auto shrink-0 px-6 py-3.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              Cotizar Cuenta Familiar
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CALCULADORA INTERACTIVA A PANTALLA COMPLETA (WHATSAPP + CORREO)
      ====================================================================== */}
      <section
        id="calculadora"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white border-t border-black/[0.06]"
      >
        <div className="w-full">
          <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
              {/* Controles Interactivos */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
                    Simulador Interactivo
                  </p>
                  <h2 className="mt-1 text-2xl sm:text-4xl font-bold text-[#1d1d1f]">
                    Calcula tu presupuesto al instante.
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#6e6e73]">
                    Elige el plan, el tipo de vehículo y el número de unidades para obtener el
                    desglose exacto y enviarlo a nuestro WhatsApp o correo electrónico.
                  </p>
                </div>

                {/* Paso 1: Plan */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                    1. Elige el Plan
                  </label>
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
                              ? 'bg-white border-[#0066cc] ring-2 ring-[#0066cc]/20 shadow-xs'
                              : 'bg-white/70 border-black/[0.08] hover:bg-white'
                          }`}
                        >
                          <span className="block text-xs font-bold text-[#1d1d1f]">
                            {plan.shortName}
                          </span>
                          <span className="block text-[11px] text-[#0066cc] font-semibold mt-0.5">
                            {formatPEN(plan.firstYearTotal)} / 1er año
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 2: Categoría de Vehículo */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                    2. Tipo de Vehículo
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Camioneta / Auto Particular',
                      'Multi-Vehículo Familiar',
                      'Minivan Mercedes-Benz / Renault',
                      'Camión / Tráiler 24V',
                      'Motocicleta',
                    ].map((type) => {
                      const active = selectedVehicleType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedVehicleType(type)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-[#1d1d1f] text-white'
                              : 'bg-white text-[#1d1d1f] border border-black/[0.08] hover:bg-black/[0.04]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Paso 3: Cantidad de Vehículos */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="calc-range"
                      className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73]"
                    >
                      3. Cantidad de Vehículos
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setVehicleCount((c) => Math.max(1, c - 1))}
                        className="w-8 h-8 rounded-full bg-white border border-black/15 font-bold text-sm hover:bg-black/5 cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={vehicleCount}
                        onChange={(e) =>
                          setVehicleCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))
                        }
                        className="w-16 text-center font-bold text-base bg-white border border-black/15 rounded-xl py-1"
                      />
                      <button
                        type="button"
                        onClick={() => setVehicleCount((c) => Math.min(100, c + 1))}
                        className="w-8 h-8 rounded-full bg-white border border-black/15 font-bold text-sm hover:bg-black/5 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <input
                    id="calc-range"
                    type="range"
                    min={1}
                    max={30}
                    value={Math.min(30, vehicleCount)}
                    onChange={(e) => setVehicleCount(Number(e.target.value))}
                    className="w-full accent-[#0066cc] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#6e6e73] mt-1">
                    <span>1 vehículo</span>
                    <span>2–3 (Familiar)</span>
                    <span>10–30+ (Flota)</span>
                  </div>
                </div>
              </div>

              {/* Tarjeta de Resultado y Envío Dual (WhatsApp + industriascopai@gmail.com) */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.08] shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.07]">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0066cc]">
                      Cotización Estimada
                    </span>
                    <h3 className="text-xl font-bold text-[#1d1d1f]">{activePlan.name}</h3>
                    <p className="text-xs text-[#6e6e73]">{selectedVehicleType}</p>
                  </div>
                  <span className="text-xs font-bold bg-[#f5f5f7] px-3.5 py-1.5 rounded-full text-[#1d1d1f]">
                    {calculation.count} {calculation.count === 1 ? 'unidad' : 'unidades'}
                  </span>
                </div>

                <dl className="mt-5 space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6e6e73]">
                      Equipos GPS Europeos + Instalación ({calculation.count}×):
                    </dt>
                    <dd className="font-semibold text-[#1d1d1f]">
                      {formatPEN(calculation.equipmentTotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#6e6e73]">Servicio Anual 1er Año (SIM 4G + App):</dt>
                    <dd className="font-semibold text-[#1d1d1f]">
                      {formatPEN(calculation.annualServiceTotal)}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-black/[0.08] flex items-baseline justify-between">
                    <dt className="font-bold text-[#1d1d1f]">Inversión Total 1er Año:</dt>
                    <dd className="text-3xl font-extrabold text-[#0066cc]">
                      {formatPEN(calculation.firstYearTotal)}
                    </dd>
                  </div>
                  <div className="p-3 rounded-xl bg-[#f5f5f7] flex items-center justify-between text-xs">
                    <span className="text-[#6e6e73]">Renovación anual desde el 2do año:</span>
                    <span className="font-bold text-[#1d1d1f]">
                      {formatPEN(calculation.renewalAnnualTotal)} / año
                    </span>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={calculatorWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar cotización por WhatsApp</span>
                  </a>

                  <a
                    href={calculatorEmailLink}
                    className="w-full py-3 px-5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#0066cc]" />
                    <span>Enviar a {BRAND_CONFIG.contactEmail}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. APLICACIONES MÓVILES Y CAPACIDADES (A PANTALLA COMPLETA)
      ====================================================================== */}
      <section
        id="aplicaciones"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-[#f5f5f7] border-t border-black/[0.06]"
      >
        <div className="w-full">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              Experiencia Móvil y Web
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Control total en Google Play Store, iPhone y Computadora.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#6e6e73]">
              Recibe alertas sonoras de bolsillo incluso con el celular bloqueado, revisa el
              historial de viajes y navega hasta tu vehículo en un toque.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_CAPABILITIES.map((cap, idx) => {
              const icons = [
                Shield,
                AlertOctagon,
                BellRing,
                Navigation,
                Users,
                FileSpreadsheet,
              ];
              const IconComponent = icons[idx % icons.length];
              return (
                <div
                  key={cap.title}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-black/[0.07]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#f5f5f7] flex items-center justify-center">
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
          8. PREGUNTAS FRECUENTES Y FORMULARIO DE COTIZACIÓN (WHATSAPP + GMAIL)
      ====================================================================== */}
      <section
        id="preguntas"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-14 xl:px-20 bg-white border-t border-black/[0.06]"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          {/* Preguntas Frecuentes */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0066cc]">
              Preguntas Frecuentes
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1d1d1f]">
              Respuestas claras antes de instalar.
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

          {/* Formulario Directo con Envío por WhatsApp o Correo industriascopai@gmail.com */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0066cc]">
                Contacto Comercial Directo
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                Solicita tu cotización o agenda tu instalación
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6e6e73]">
                Completa tus datos y elige si prefieres enviarnos tu solicitud por{' '}
                <strong className="text-[#1d1d1f]">WhatsApp</strong> o a nuestro correo{' '}
                <strong className="text-[#1d1d1f]">{BRAND_CONFIG.contactEmail}</strong>.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Tu nombre o empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Pérez / Transportes..."
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Vehículo(s) a instalar
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. 1 Camioneta Hilux / 2 Minivanes Sprinter..."
                    value={quoteVehicleDesc}
                    onChange={(e) => setQuoteVehicleDesc(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                    Ciudad o departamento
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Lima, Tarapoto, Arequipa, Trujillo..."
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
                      `Solicitud de Cotización GPS — ${quoteName || 'Cliente Web'}`,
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
          9. FOOTER LIMPIO A PANTALLA COMPLETA (SIN BOTÓN DE SISTEMA)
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
              | Catálogo Comercial de Rastreo Satelital 4G
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#6e6e73]">
            <a href="#vehiculos" className="hover:text-[#1d1d1f]">
              Vehículos
            </a>
            <a href="#tecnologia" className="hover:text-[#1d1d1f]">
              Equipos Europeos
            </a>
            <a href="#planes" className="hover:text-[#1d1d1f]">
              Planes y Precios
            </a>
            <a href="#calculadora" className="hover:text-[#1d1d1f]">
              Calculadora
            </a>
            <a href={`mailto:${BRAND_CONFIG.contactEmail}`} className="text-[#0066cc] hover:underline">
              {BRAND_CONFIG.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e6e73]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.companyName}. Todos los derechos reservados.
          </p>
          <p>
            Correo: <strong className="text-[#1d1d1f]">{BRAND_CONFIG.contactEmail}</strong> •
            WhatsApp: <strong className="text-[#1d1d1f]">{BRAND_CONFIG.whatsappDisplay}</strong>
          </p>
        </div>
      </footer>

      {/* =====================================================================
          MODAL INTERACTIVO DE COTIZACIÓN DE PRODUCTO (WHATSAPP + CORREO)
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
                  Cotizar Producto Seleccionado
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
                  <span className="text-[#6e6e73] block">Referencia seleccionada:</span>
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
                    Cantidad de vehículos
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={modalUnitsCount}
                    onChange={(e) =>
                      setModalUnitsCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1d1d1f] mb-1">
                  Marca / modelo de tu vehículo (opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Toyota Hilux / Mercedes-Benz Sprinter / Moto..."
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
                  <span>Enviar Cotización por WhatsApp</span>
                </a>

                <a
                  href={buildMailtoUrl(
                    `Cotización: ${quoteModalProduct.title}`,
                    buildModalQuoteText()
                  )}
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
          MODAL LIGHTBOX PARA AMPLIAR FICHAS DE EQUIPOS GPS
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
