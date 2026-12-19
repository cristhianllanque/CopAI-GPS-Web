import React, { useMemo, useState, useEffect } from 'react';
import {
  Check,
  ShieldAlert,
  Power,
  Building2,
  MessageCircle,
  Mail,
  Info,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  B2C_CONFIGURATOR_RULES,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/catalogConfig';
import {
  calculateB2CConfiguration,
  buildB2CWhatsAppMessage,
  formatPEN,
} from '../utils/pricingCalculators';

export default function B2CConfigurator({ initialVehicleType = 'auto' }) {
  const [vehicleType, setVehicleType] = useState(initialVehicleType);
  const [vehicleSubtype, setVehicleSubtype] = useState(
    B2C_CONFIGURATOR_RULES[initialVehicleType]?.subtypes[0] || ''
  );
  const [includeSos, setIncludeSos] = useState(false);
  const [includeImmobilizer, setIncludeImmobilizer] = useState(true);
  const [isEnterprise, setIsEnterprise] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (initialVehicleType === 'moto' || initialVehicleType === 'auto') {
      setVehicleType(initialVehicleType);
      setVehicleSubtype(B2C_CONFIGURATOR_RULES[initialVehicleType].subtypes[0]);
      if (initialVehicleType === 'moto') {
        setIsEnterprise(false);
      }
    }
  }, [initialVehicleType]);

  const rules = B2C_CONFIGURATOR_RULES[vehicleType] || B2C_CONFIGURATOR_RULES.auto;

  const handleVehicleSwitch = (nextType) => {
    setVehicleType(nextType);
    setVehicleSubtype(B2C_CONFIGURATOR_RULES[nextType].subtypes[0]);
    if (nextType === 'moto') {
      setIsEnterprise(false);
    }
  };

  const config = useMemo(
    () =>
      calculateB2CConfiguration({
        vehicleType,
        includeSos,
        includeImmobilizer,
        isEnterprise,
        quantity,
        vehicleSubtype,
      }),
    [vehicleType, includeSos, includeImmobilizer, isEnterprise, quantity, vehicleSubtype]
  );

  const whatsappMessage = useMemo(() => buildB2CWhatsAppMessage(config), [config]);

  return (
    <div
      id="configurador-b2c"
      className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-9 lg:p-11 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-black/[0.07]">
        <div>
          <div className="inline-flex items-center gap-2 text-[#0066cc] text-[11px] font-bold uppercase tracking-widest">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Configurador Interactivo B2C · Clientes Finales</span>
          </div>
          <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
            Arma tu plan a medida según tu vehículo.
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6e6e73] max-w-2xl">
            Activa <strong>Botón SOS</strong> o <strong>Bloqueo remoto seguro</strong> de manera
            independiente y visualiza al instante el nombre del plan, precio inicial (12 meses
            incluidos) y renovación anual.
          </p>
        </div>

        {/* Selector rápido de tipo de vehículo */}
        <div className="inline-flex p-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] self-start lg:self-auto">
          {[
            { id: 'auto', label: 'Autos y Minivanes (desde S/ 750)' },
            { id: 'moto', label: 'Motocicletas (desde S/ 550)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleVehicleSwitch(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                vehicleType === tab.id
                  ? 'bg-[#1d1d1f] text-white shadow-2xs'
                  : 'text-[#6e6e73] hover:text-[#1d1d1f]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* CONTROLES IZQUIERDA */}
        <div className="lg:col-span-7 space-y-6">
          {/* Paso 1: Subtipo de vehículo */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6e6e73] mb-2.5">
              1. Especifica tu vehículo
            </label>
            <div className="flex flex-wrap gap-2">
              {rules.subtypes.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setVehicleSubtype(st)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    vehicleSubtype === st
                      ? 'bg-[#0066cc] text-white font-semibold'
                      : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            {vehicleType === 'auto' && (
              <p className="mt-2 text-[11px] text-[#6e6e73]">
                Una minivan de 16 pasajeros puede elegir cualquier plan Personal, SOS, Plus o Total
                según las funcionalidades que necesite; no se clasifica automáticamente como
                Empresarial.
              </p>
            )}
          </div>

          {/* Paso 2: Funcionalidades adicionales independientes */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#6e6e73]">
                2. Elige tus funcionalidades (independientes)
              </label>
              <span className="text-[11px] font-semibold text-[#0066cc]">
                Base {vehicleType === 'moto' ? 'Moto Personal' : 'Personal'}:{' '}
                {formatPEN(rules.baseInitialPrice)} · Renov. {formatPEN(rules.baseAnnualRenewal)}/año
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Toggle Botón SOS */}
              <button
                type="button"
                disabled={isEnterprise}
                onClick={() => setIncludeSos((v) => !v)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  config.includeSos
                    ? 'bg-[#0066cc]/[0.05] border-[#0066cc] ring-2 ring-[#0066cc]/15'
                    : 'bg-[#f5f5f7] border-black/[0.07] hover:bg-[#efeff4]'
                } ${isEnterprise ? 'opacity-80 cursor-default' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      config.includeSos
                        ? 'bg-[#0066cc] text-white'
                        : 'bg-white text-[#6e6e73] border border-black/10'
                    }`}
                  >
                    {isEnterprise ? 'Incluido' : config.includeSos ? '✓ Activo' : '+ Agregar'}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1d1d1f]">Botón SOS físico</p>
                  <p className="text-[11px] text-[#6e6e73] mt-0.5 leading-relaxed">
                    Auxilio prioritario con sirena en cabina. Se puede contratar sin bloqueo remoto.
                  </p>
                </div>
                {!isEnterprise && (
                  <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1d1d1f]">+{formatPEN(rules.sosInitialAddon)} inicial</span>
                    <span className="text-[#0066cc]">+{formatPEN(rules.sosAnnualAddon)}/año</span>
                  </div>
                )}
              </button>

              {/* Toggle Bloqueo Remoto Seguro */}
              <button
                type="button"
                disabled={isEnterprise}
                onClick={() => setIncludeImmobilizer((v) => !v)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  config.includeImmobilizer
                    ? 'bg-[#0066cc]/[0.05] border-[#0066cc] ring-2 ring-[#0066cc]/15'
                    : 'bg-[#f5f5f7] border-black/[0.07] hover:bg-[#efeff4]'
                } ${isEnterprise ? 'opacity-80 cursor-default' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0">
                    <Power className="w-4 h-4" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      config.includeImmobilizer
                        ? 'bg-[#0066cc] text-white'
                        : 'bg-white text-[#6e6e73] border border-black/10'
                    }`}
                  >
                    {isEnterprise
                      ? 'Incluido'
                      : config.includeImmobilizer
                      ? '✓ Activo'
                      : '+ Agregar'}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1d1d1f]">Inmovilización remota segura</p>
                  <p className="text-[11px] text-[#6e6e73] mt-0.5 leading-relaxed">
                    Bloqueo seguro (≤ 20 km/h + contraseña). Se puede contratar sin botón SOS.
                  </p>
                </div>
                {!isEnterprise && (
                  <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1d1d1f]">
                      +{formatPEN(rules.immobilizerInitialAddon)} inicial
                    </span>
                    <span className="text-[#0066cc]">
                      +{formatPEN(rules.immobilizerAnnualAddon)}/año
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* Opción Plan Empresarial (solo en Autos / Flotas) */}
            {vehicleType === 'auto' && (
              <div className="mt-3 p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#1d1d1f] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#1d1d1f]">
                      ¿Necesitas gestión de flota empresarial con Teltonika FMC130?
                    </p>
                    <p className="text-[11px] text-[#6e6e73] mt-0.5">
                      Plan Empresarial ({formatPEN(rules.enterprisePlan.initialPrice)} inicial ·{' '}
                      {formatPEN(rules.enterprisePlan.annualRenewal)}/año): incluye FMC130, SOS,
                      inmovilización segura, roles corporativos y reportes Excel/PDF.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEnterprise((v) => !v)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer shrink-0 border ${
                    isEnterprise
                      ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                      : 'bg-white text-[#1d1d1f] border-black/15 hover:bg-black/5'
                  }`}
                >
                  {isEnterprise ? '✓ Plan Empresarial Activo' : 'Activar Empresarial'}
                </button>
              </div>
            )}
          </div>

          {/* Paso 3: Cantidad */}
          <div className="p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#6e6e73] block">
                3. Cantidad de vehículos
              </span>
              <span className="text-[11px] text-[#6e6e73]">
                Ajusta si deseas cotizar más de una unidad.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-full bg-white border border-black/10 font-bold text-sm hover:bg-black/5 cursor-pointer"
                aria-label="Disminuir cantidad"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                max={100}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
                className="w-16 text-center font-bold text-sm bg-white border border-black/15 rounded-xl py-2"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                className="w-9 h-9 rounded-full bg-white border border-black/10 font-bold text-sm hover:bg-black/5 cursor-pointer"
                aria-label="Aumentar cantidad"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* RESULTADO EN VIVO DERECHA */}
        <div className="lg:col-span-5 rounded-3xl bg-[#f5f5f7] border border-black/[0.08] p-6 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-black/[0.07]">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066cc]">
                Plan Configurado · {config.hardwareModel}
              </span>
              <h4 className="mt-0.5 text-2xl font-extrabold text-[#1d1d1f]">{config.planName}</h4>
              <p className="text-xs text-[#6e6e73] mt-0.5">{config.vehicleSubtype}</p>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white text-[#1d1d1f] border border-black/[0.08] shrink-0">
              {config.quantity} {config.quantity === 1 ? 'unidad' : 'unidades'}
            </span>
          </div>

          {/* Precios calculados */}
          <div className="p-5 rounded-2xl bg-white border border-black/[0.06] space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <span className="text-xs font-medium text-[#6e6e73] block">
                  Precio inicial (12 meses incluidos)
                </span>
                {config.quantity > 1 && (
                  <span className="text-[11px] text-[#6e6e73]">
                    {formatPEN(config.unitInitialPrice)} por vehículo
                  </span>
                )}
              </div>
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1d1d1f]">
                {formatPEN(config.totalInitialPrice)}
              </span>
            </div>

            <div className="pt-3 border-t border-black/[0.07] flex items-center justify-between text-xs sm:text-sm">
              <span className="text-[#6e6e73] font-medium">Renovación anual (desde 2do año):</span>
              <span className="font-bold text-[#0066cc]">
                {formatPEN(config.totalAnnualRenewal)} / año
              </span>
            </div>
          </div>

          {/* Funcionalidades incluidas dinámicas */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] mb-2">
              Funcionalidades incluidas
            </p>
            <ul className="space-y-2">
              {config.features.map((feat) => (
                <li key={feat} className="text-xs text-[#1d1d1f] flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nota de compatibilidad / ambiente */}
          <div className="p-3 rounded-xl bg-white border border-black/[0.06] flex items-start gap-2 text-[11px] text-[#6e6e73] leading-relaxed">
            <Info className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
            <span>
              {vehicleType === 'moto'
                ? 'Instalación en motocicletas sujeta a compatibilidad eléctrica, validación previa de funciones SOS/inmovilización y protección contra humedad y condiciones ambientales.'
                : 'Instalación sujeta a compatibilidad eléctrica y validación técnica previa. El bloqueo remoto opera como inmovilización segura del vehículo (≤ 20 km/h), nunca como apagado indiscriminado en circulación.'}
            </span>
          </div>

          {/* Botones WhatsApp + Correo */}
          <div className="space-y-2 pt-1">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Cotizar {config.planName} por WhatsApp</span>
            </a>

            <a
              href={buildMailtoUrl(
                `Cotización CopAI GPS — ${config.planName} (${config.quantity} ${
                  config.quantity === 1 ? 'unidad' : 'unidades'
                })`,
                whatsappMessage
              )}
              className="w-full py-3 px-5 rounded-full bg-white hover:bg-black/5 text-[#1d1d1f] border border-black/10 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <Mail className="w-4 h-4 text-[#0066cc]" />
              <span>Enviar resumen a {BRAND_CONFIG.contactEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
