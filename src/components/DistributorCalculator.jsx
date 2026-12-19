import React, { useMemo, useState } from 'react';
import {
  Calculator,
  TrendingUp,
  Truck,
  Sparkles,
  MessageCircle,
  Mail,
  Info,
  AlertTriangle,
  RefreshCw,
  Wrench,
  PackageCheck,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  DISTRIBUTOR_PROGRAM,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/catalogConfig';
import {
  calculateB2BSimulation,
  buildB2BWhatsAppMessage,
  formatPEN,
} from '../utils/pricingCalculators';

export default function DistributorCalculator() {
  const kitProducts = DISTRIBUTOR_PROGRAM.kitMode.products;
  const essentialProducts = DISTRIBUTOR_PROGRAM.essentialMode.products;
  const licenseCfg = DISTRIBUTOR_PROGRAM.license;

  // Modalidad: 'kit' (Kit Completo) | 'esencial' (Equipo Esencial)
  const [mode, setMode] = useState('kit');

  // Cantidades para Modalidad B: Kit Completo (combinables entre todos los productos)
  const [kitQuantities, setKitQuantities] = useState({
    moto_personal: 1,
    moto_sos: 0,
    moto_plus: 1,
    moto_total: 0,
    auto_personal: 1,
    auto_sos: 0,
    auto_plus: 1,
    auto_total: 0,
    empresarial: 1,
  });

  // Cantidades y plan público destino para Modalidad A: Equipo Esencial
  const [essQuantities, setEssQuantities] = useState({
    ess_fmc920: 4,
    ess_fmc130: 1,
  });
  const [essTargetPlans, setEssTargetPlans] = useState({
    ess_fmc920: 'auto_personal',
    ess_fmc130: 'empresarial',
  });

  // Envío total (referencia inicial editable S/ 15)
  const [shippingCost, setShippingCost] = useState(DISTRIBUTOR_PROGRAM.defaultShippingReference);

  // Estado de licencia: 'pago' | 'promo_3_primeros' | 'vigente'
  const [licenseMode, setLicenseMode] = useState('pago');

  // Modalidad alternativa de renovación B2B para proyección Año 2+: 'anual' | 'mensual'
  const [renewalMode, setRenewalMode] = useState('anual');

  // Gastos propios opcionales del distribuidor (default 0 — NO se descuentan automáticamente)
  const [optionalExtraExpenses, setOptionalExtraExpenses] = useState(0);

  const kitById = useMemo(
    () => Object.fromEntries(kitProducts.map((p) => [p.id, p])),
    [kitProducts]
  );

  const itemsForCalc = useMemo(() => {
    if (mode === 'esencial') {
      return essentialProducts.map((p) => ({
        productId: p.id,
        quantity: essQuantities[p.id] || 0,
        targetPlanId: essTargetPlans[p.id] || p.defaultTargetPlanId,
      }));
    }
    return kitProducts.map((p) => ({
      productId: p.id,
      quantity: kitQuantities[p.id] || 0,
    }));
  }, [mode, essentialProducts, essQuantities, essTargetPlans, kitProducts, kitQuantities]);

  const sim = useMemo(
    () =>
      calculateB2BSimulation({
        mode,
        items: itemsForCalc,
        shippingCost,
        licenseMode,
        renewalMode,
        optionalExtraExpenses,
      }),
    [mode, itemsForCalc, shippingCost, licenseMode, renewalMode, optionalExtraExpenses]
  );

  const summaryMessage = useMemo(() => buildB2BWhatsAppMessage(sim), [sim]);

  const applyPreset = (preset) => {
    setMode(preset.mode);
    if (preset.mode === 'kit') {
      setKitQuantities({
        moto_personal: 0,
        moto_sos: 0,
        moto_plus: 0,
        moto_total: 0,
        auto_personal: 0,
        auto_sos: 0,
        auto_plus: 0,
        auto_total: 0,
        empresarial: 0,
        ...preset.quantities,
      });
    } else {
      setEssQuantities({
        ess_fmc920: 0,
        ess_fmc130: 0,
        ...preset.quantities,
      });
    }
    if (preset.licenseMode) setLicenseMode(preset.licenseMode);
    setShippingCost(DISTRIBUTOR_PROGRAM.defaultShippingReference);
  };

  const kitGroups = [
    { key: 'moto', label: 'Motocicletas y Mototaxis (FMC920)' },
    { key: 'auto', label: 'Autos, Taxis, SUV y Minivanes (FMC920)' },
    { key: 'empresa', label: 'Empresas y Flotas (FMC130)' },
  ];

  return (
    <div
      id="calculadora-b2b"
      className="rounded-3xl bg-gradient-to-b from-[#111827] to-[#0B0F17] border border-sky-400/30 p-5 sm:p-8 lg:p-10 shadow-xl"
    >
      {/* Cabecera */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-4 h-4" />
            <span>Simulador Profesional de Rentabilidad B2B</span>
          </div>
          <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Calcula inversión, margen comercial y renovaciones.
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-3xl">
            Elige <strong>Equipo Esencial</strong> o <strong>Kit Completo</strong>, combina
            distintos productos en la misma simulación e ingresa tu envío referencial y condición de
            licencia.
          </p>
        </div>

        {/* Selector de Modalidad */}
        <div className="inline-flex p-1 rounded-full bg-white/[0.07] border border-white/15 self-start lg:self-auto">
          {[
            { id: 'esencial', label: 'Modalidad A: Equipo Esencial' },
            { id: 'kit', label: 'Modalidad B: Kit Completo' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                mode === tab.id
                  ? 'bg-sky-500 text-slate-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Escenarios rápidos */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
          Ejemplos rápidos:
        </span>
        {[
          {
            label: '5 Equipos Esenciales (Licencia Gratis)',
            mode: 'esencial',
            quantities: { ess_fmc920: 4, ess_fmc130: 1 },
            licenseMode: 'pago',
          },
          {
            label: '3 Kits Promo (3 primeros socios)',
            mode: 'kit',
            quantities: { moto_plus: 1, auto_plus: 2 },
            licenseMode: 'promo_3_primeros',
          },
          {
            label: '5 Kits Mixtos (Licencia Gratis)',
            mode: 'kit',
            quantities: { moto_personal: 1, moto_plus: 1, auto_personal: 1, auto_plus: 1, empresarial: 1 },
            licenseMode: 'pago',
          },
          {
            label: '10 Kits Cartera Mixta',
            mode: 'kit',
            quantities: { moto_plus: 3, auto_personal: 2, auto_plus: 3, empresarial: 2 },
            licenseMode: 'pago',
          },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-slate-200 transition-all cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Advertencia obligatoria para Modalidad Equipo Esencial */}
      {mode === 'esencial' && (
        <div className="mt-5 p-4 rounded-2xl bg-amber-500/12 border border-amber-400/35 flex items-start gap-3 text-xs text-amber-100 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-200 block mb-0.5">
              Modalidad Equipo Esencial — Sin accesorios de instalación
            </strong>
            <span>{DISTRIBUTOR_PROGRAM.essentialMode.warningCalculator}</span>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* COLUMNA IZQUIERDA: SELECCIÓN DE PRODUCTOS Y PARÁMETROS */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Productos y cantidades combinables */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                1. Selecciona productos y cantidades ({mode === 'esencial' ? 'Equipo Esencial' : 'Kit Completo'})
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-500/20 text-sky-300">
                Total: {sim.totalUnits} {sim.totalUnits === 1 ? 'equipo' : 'equipos'}
              </span>
            </div>

            {mode === 'esencial' ? (
              <div className="space-y-3">
                {essentialProducts.map((p) => {
                  const qty = essQuantities[p.id] || 0;
                  const targetPlanId = essTargetPlans[p.id] || p.defaultTargetPlanId;
                  const targetPlan = kitById[targetPlanId] || kitById.auto_personal;
                  return (
                    <div
                      key={p.id}
                      className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-white">{p.name}</p>
                          <p className="text-xs text-slate-300 mt-0.5">
                            Precio distribuidor:{' '}
                            <strong className="text-sky-300">{formatPEN(p.distributorPrice)}</strong>{' '}
                            <span className="text-slate-500">·</span> Público ref. ({targetPlan.name}):{' '}
                            <strong className="text-white">
                              {formatPEN(targetPlan.suggestedPublicPrice)}
                            </strong>
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{p.description}</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                          <button
                            type="button"
                            onClick={() =>
                              setEssQuantities((prev) => ({
                                ...prev,
                                [p.id]: Math.max(0, (prev[p.id] || 0) - 1),
                              }))
                            }
                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm cursor-pointer"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            min={0}
                            max={500}
                            value={qty}
                            onChange={(e) =>
                              setEssQuantities((prev) => ({
                                ...prev,
                                [p.id]: Math.max(0, Math.min(500, Math.floor(Number(e.target.value) || 0))),
                              }))
                            }
                            className="w-16 text-center py-1.5 rounded-xl bg-[#0B0F17] border border-white/20 text-white text-sm font-bold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setEssQuantities((prev) => ({
                                ...prev,
                                [p.id]: Math.min(500, (prev[p.id] || 0) + 1),
                              }))
                            }
                            className="w-8 h-8 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <label className="text-slate-400 font-medium">
                          Plan público de referencia para proyectar ventas y renovaciones:
                        </label>
                        <select
                          value={targetPlanId}
                          onChange={(e) =>
                            setEssTargetPlans((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#0B0F17] border border-white/20 text-white text-xs font-semibold focus:outline-none focus:border-sky-400"
                        >
                          {p.compatiblePlanIds.map((pid) => {
                            const tp = kitById[pid];
                            if (!tp) return null;
                            return (
                              <option key={pid} value={pid}>
                                {tp.name} (Público {formatPEN(tp.suggestedPublicPrice)} · Renov.{' '}
                                {formatPEN(tp.renewalAnnualPublic)})
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {kitGroups.map((grp) => (
                  <div key={grp.key} className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {grp.label}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {kitProducts
                        .filter((p) => p.group === grp.key)
                        .map((p) => {
                          const qty = kitQuantities[p.id] || 0;
                          return (
                            <div
                              key={p.id}
                              className={`rounded-2xl p-3.5 border transition-all flex items-center justify-between gap-2 ${
                                qty > 0
                                  ? 'bg-sky-500/10 border-sky-400/40'
                                  : 'bg-white/[0.03] border-white/10'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-bold text-white truncate">
                                  {p.name}
                                </p>
                                <p className="text-[11px] text-slate-300 mt-0.5">
                                  Socio:{' '}
                                  <strong className="text-sky-300">
                                    {formatPEN(p.distributorPrice)}
                                  </strong>{' '}
                                  · Sug:{' '}
                                  <strong className="text-white">
                                    {formatPEN(p.suggestedPublicPrice)}
                                  </strong>
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setKitQuantities((prev) => ({
                                      ...prev,
                                      [p.id]: Math.max(0, (prev[p.id] || 0) - 1),
                                    }))
                                  }
                                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs cursor-pointer"
                                >
                                  −
                                </button>
                                <input
                                  type="number"
                                  min={0}
                                  max={500}
                                  value={qty}
                                  onChange={(e) =>
                                    setKitQuantities((prev) => ({
                                      ...prev,
                                      [p.id]: Math.max(
                                        0,
                                        Math.min(500, Math.floor(Number(e.target.value) || 0))
                                      ),
                                    }))
                                  }
                                  className="w-12 text-center py-1 rounded-lg bg-[#0B0F17] border border-white/20 text-white text-xs font-bold"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setKitQuantities((prev) => ({
                                      ...prev,
                                      [p.id]: Math.min(500, (prev[p.id] || 0) + 1),
                                    }))
                                  }
                                  className="w-7 h-7 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2. Envío, Renovaciones y Gastos propios opcionales */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-300 block">
              2. Envío, modalidad de renovación y gastos opcionales
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Envío editable (ref. S/ 15) */}
              <div className="p-3.5 rounded-xl bg-[#0B0F17]/80 border border-white/10">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5">
                  <Truck className="w-3.5 h-3.5 text-sky-300" />
                  <span>Costo total de envío (S/)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">
                    S/
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={10000}
                    value={shippingCost}
                    onChange={(e) => setShippingCost(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-white text-sm font-bold focus:outline-none focus:border-sky-400"
                  />
                </div>
                <span className="block text-[10px] text-slate-400 mt-1">
                  Referencia inicial editable: S/ {DISTRIBUTOR_PROGRAM.defaultShippingReference}.
                </span>
              </div>

              {/* Modalidad Renovación B2B */}
              <div className="p-3.5 rounded-xl bg-[#0B0F17]/80 border border-white/10 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Renovación Año 2+</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'anual', label: 'Anual socio' },
                    { id: 'mensual', label: 'Mensual ×12' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setRenewalMode(m.id)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                        renewalMode === m.id
                          ? 'bg-sky-500 text-slate-950 border-sky-400'
                          : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <span className="block text-[10px] text-slate-400 mt-1">
                  Alternativas, no acumulativas.
                </span>
              </div>

              {/* Gastos propios opcionales (default 0) */}
              <div className="p-3.5 rounded-xl bg-[#0B0F17]/80 border border-white/10">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5">
                  <Wrench className="w-3.5 h-3.5 text-slate-300" />
                  <span>Gastos propios (opcional)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">
                    S/
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    value={optionalExtraExpenses}
                    onChange={(e) =>
                      setOptionalExtraExpenses(Math.max(0, Number(e.target.value) || 0))
                    }
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-white text-sm font-bold focus:outline-none focus:border-sky-400"
                  />
                </div>
                <span className="block text-[10px] text-slate-400 mt-1">
                  Opcional (mano de obra/accesorios extra).
                </span>
              </div>
            </div>
          </div>

          {/* 3. Licencia Profesional B2B */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  3. Licencia Profesional B2B ({formatPEN(licenseCfg.annualPrice)}/año por distribuidor)
                </span>
              </div>
              {sim.freeByVolume && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                  ✓ Exonerada Año 1 (≥ {licenseCfg.freeMinUnits} equipos)
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                {
                  id: 'pago',
                  label: sim.freeByVolume ? 'Gratis (≥ 5 equipos)' : `De pago (${formatPEN(licenseCfg.annualPrice)})`,
                },
                { id: 'promo_3_primeros', label: 'Gratis (3 primeros socios)' },
                { id: 'vigente', label: 'Licencia ya vigente (S/ 0)' },
              ].map((opt) => {
                const selected = licenseMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLicenseMode(opt.id)}
                    className={`py-2 px-3 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                      selected
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : 'bg-white/[0.05] text-slate-200 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: RESULTADOS FINANCIEROS EXACTOS */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  {mode === 'esencial' ? 'Modalidad A · Equipo Esencial' : 'Modalidad B · Kit Completo'}
                </span>
                <h4 className="text-lg font-bold text-white">Simulación Comercial Año 1</h4>
              </div>
              <PackageCheck className="w-6 h-6 text-emerald-400" />
            </div>

            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Costo mayorista de equipos ({sim.totalUnits} und.):</dt>
                <dd className="font-bold text-white">{formatPEN(sim.wholesaleEquipmentCost)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Envío ingresado:</dt>
                <dd className="font-semibold text-slate-200">{formatPEN(sim.shippingCost)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Licencia aplicable (Año 1):</dt>
                <dd
                  className={`font-bold ${
                    sim.licenseYear1Cost === 0 ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {sim.licenseYear1Cost === 0
                    ? sim.freeByVolume
                      ? 'S/ 0 (Gratis ≥ 5 und.)'
                      : sim.freeByLaunchPromo
                      ? 'S/ 0 (3 primeros socios)'
                      : sim.hasActiveLicense
                      ? 'S/ 0 (Vigente)'
                      : 'S/ 0'
                    : formatPEN(sim.licenseYear1Cost)}
                </dd>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm">
                <dt className="font-bold text-slate-200">Inversión total:</dt>
                <dd className="font-extrabold text-white">{formatPEN(sim.investment)}</dd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <dt className="font-bold text-sky-300">Ingresos potenciales por ventas:</dt>
                <dd className="font-extrabold text-sky-300">{formatPEN(sim.revenue)}</dd>
              </div>
            </dl>

            {/* KPIs Año 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/35">
                <span className="text-[11px] font-semibold text-emerald-200 block">
                  Margen comercial estimado
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block mt-0.5">
                  {formatPEN(sim.estimatedMargin)}
                </span>
                <span className="text-[10px] text-emerald-200/80 block mt-0.5">
                  Ingresos − Inversión
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-400/35">
                <span className="text-[11px] font-semibold text-sky-200 block">
                  Rentabilidad sobre inversión
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white block mt-0.5">
                  {sim.roiPercent.toFixed(1)}%
                </span>
                <span className="text-[10px] text-sky-200/80 block mt-0.5">
                  (Margen / Inversión) × 100
                </span>
              </div>
            </div>

            {/* Bloque opcional si el distribuidor ingresó gastos propios */}
            {sim.optionalExtraExpenses > 0 && (
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/15 text-xs space-y-1">
                <p className="font-bold text-slate-200">
                  Ajuste con tus gastos propios ingresados ({formatPEN(sim.optionalExtraExpenses)}):
                </p>
                <div className="flex justify-between text-slate-300">
                  <span>Margen estimado tras gastos propios:</span>
                  <strong className="text-emerald-300">
                    {formatPEN(sim.estimatedMarginWithOptional)}
                  </strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Rentabilidad ajustada:</span>
                  <strong className="text-white">{sim.roiPercentWithOptional.toFixed(1)}%</strong>
                </div>
              </div>
            )}

            {/* Margen Recurrente Potencial Año 2+ */}
            <div className="p-4 rounded-2xl bg-[#0B0F17] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                  <TrendingUp className="w-4 h-4" />
                  <span>Margen Recurrente Potencial (Año 2+)</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                  {renewalMode === 'anual' ? 'Anual socio' : 'Mensual ×12'}
                </span>
              </div>
              <div className="space-y-1 text-[11px] text-slate-300">
                <div className="flex justify-between">
                  <span>Renovaciones públicas ({sim.totalUnits} und.):</span>
                  <span className="font-semibold text-white">{formatPEN(sim.renewalPublicTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Renovaciones mayoristas B2B:</span>
                  <span className="font-semibold text-slate-200">
                    −{formatPEN(sim.renewalWholesaleTotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Licencia anual distribuidor:</span>
                  <span className="font-semibold text-slate-200">
                    −{formatPEN(sim.renewalLicenseAnnual)}
                  </span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs font-bold text-slate-200">Margen recurrente anual est.:</span>
                <span
                  className={`text-xl font-extrabold ${
                    sim.recurringAnnualMargin >= 0 ? 'text-sky-300' : 'text-amber-300'
                  }`}
                >
                  {formatPEN(sim.recurringAnnualMargin)}
                </span>
              </div>
            </div>

            {/* Aviso legal obligatorio */}
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 flex items-start gap-2 text-[11px] text-amber-100/90 leading-relaxed">
              <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                <strong>Aviso importante:</strong> Los resultados mostrados son{' '}
                <strong>estimaciones comerciales referenciales</strong>. No constituyen utilidad
                neta ni ganancias garantizadas; no descuentan automáticamente instalación, mano de
                obra, tributos ni gastos operativos del distribuidor.
              </span>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-1">
              <a
                href={buildWhatsAppUrl(summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Simulación y Ser Distribuidor</span>
              </a>
              <a
                href={buildMailtoUrl(
                  `Postulación Distribuidor B2B (${sim.totalUnits} equipos) — CopAI GPS`,
                  summaryMessage
                )}
                className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4 text-sky-300" />
                <span>Solicitar Información por Correo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
