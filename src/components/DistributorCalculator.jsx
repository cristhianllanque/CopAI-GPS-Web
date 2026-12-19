import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  Calculator,
  PackageCheck,
  Truck,
  Wrench,
  Sparkles,
  MessageCircle,
  Mail,
  Info,
  RefreshCw,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  DISTRIBUTOR_PROGRAM,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../config/catalogConfig';

function formatPEN(amount) {
  const num = Number(amount) || 0;
  const sign = num < 0 ? '-' : '';
  return `${sign}S/ ${Math.abs(Math.round(num)).toLocaleString('es-PE')}`;
}

export default function DistributorCalculator() {
  const plans = DISTRIBUTOR_PROGRAM.plans;
  const licenseCfg = DISTRIBUTOR_PROGRAM.license;

  // Cantidades por plan (arranca con un ejemplo equilibrado de 5 equipos -> Licencia Año 1 gratis)
  const [quantities, setQuantities] = useState({
    personal: 2,
    seguridad_plus: 2,
    empresarial: 1,
  });

  // Gastos estimados de instalación + movilidad por plan (editables por el socio)
  const [installCosts, setInstallCosts] = useState({
    personal: plans[0].defaultInstallAndMobilityCost,       // S/ 90
    seguridad_plus: plans[1].defaultInstallAndMobilityCost, // S/ 160
    empresarial: plans[2].defaultInstallAndMobilityCost,    // S/ 200
  });

  // Costo de envío total estimado (editable libremente en Soles)
  const [shippingCost, setShippingCost] = useState(100);
  const [shippingTouched, setShippingTouched] = useState(false);

  // Promoción de lanzamiento: 3 primeros socios con licencia Año 1 gratis sin mínimo de 5 equipos
  const [applyLaunchPromo, setApplyLaunchPromo] = useState(false);

  // Modalidad alternativa de renovación B2B para proyectar Año 2+ ('anual' | 'mensual')
  const [renewalMode, setRenewalMode] = useState('anual');

  const updateQty = (planId, nextVal) => {
    const clean = Math.max(0, Math.min(200, Number(nextVal) || 0));
    setQuantities((prev) => {
      const updated = { ...prev, [planId]: clean };
      if (!shippingTouched) {
        const totalU = updated.personal + updated.seguridad_plus + updated.empresarial;
        setShippingCost(totalU * 20);
      }
      return updated;
    });
  };

  const applyPreset = (preset) => {
    setQuantities(preset.quantities);
    setApplyLaunchPromo(Boolean(preset.promo));
    const totalU =
      preset.quantities.personal +
      preset.quantities.seguridad_plus +
      preset.quantities.empresarial;
    setShippingCost(totalU * 20);
    setShippingTouched(false);
  };

  const calc = useMemo(() => {
    const totalUnits =
      quantities.personal + quantities.seguridad_plus + quantities.empresarial;

    let devicesInvestment = 0;
    let installAndMobilityTotal = 0;
    let grossSalesRevenue = 0;
    let grossMarginBeforeCosts = 0;
    let renewalClientRevenue = 0;
    let renewalB2BCost = 0;

    plans.forEach((p) => {
      const q = quantities[p.id] || 0;
      const inst = Math.max(0, Number(installCosts[p.id]) || 0);
      devicesInvestment += q * p.wholesalePrice;
      installAndMobilityTotal += q * inst;
      grossSalesRevenue += q * p.suggestedPublicPrice;
      grossMarginBeforeCosts += q * (p.suggestedPublicPrice - p.wholesalePrice);
      renewalClientRevenue += q * p.suggestedRenewalB2C;
      renewalB2BCost +=
        renewalMode === 'anual'
          ? q * p.renewalAnnualB2B
          : q * p.renewalMonthlyB2B * 12;
    });

    const cleanShipping = totalUnits > 0 ? Math.max(0, Number(shippingCost) || 0) : 0;

    // Reglas de Licencia Año 1
    const freeByVolume = totalUnits >= licenseCfg.freeMinUnits;
    const freeByPromo = !freeByVolume && applyLaunchPromo;
    const licenseYear1Cost =
      totalUnits === 0 || freeByVolume || freeByPromo ? 0 : licenseCfg.annualPrice;

    const totalInitialOutlay =
      devicesInvestment + installAndMobilityTotal + cleanShipping + licenseYear1Cost;

    const netOperatingMarginYear1 = grossSalesRevenue - totalInitialOutlay;

    const roiPercent =
      totalInitialOutlay > 0
        ? (netOperatingMarginYear1 / totalInitialOutlay) * 100
        : 0;
    const salesMarginPercent =
      grossSalesRevenue > 0
        ? (netOperatingMarginYear1 / grossSalesRevenue) * 100
        : 0;

    // Ingresos recurrentes Año 2+: renovaciones clientes - costo B2B - licencia anual S/ 299
    const renewalLicenseYear2 = totalUnits > 0 ? licenseCfg.annualPrice : 0;
    const renewalGrossMargin = renewalClientRevenue - renewalB2BCost;
    const renewalNetAnnualIncome = renewalGrossMargin - renewalLicenseYear2;

    return {
      totalUnits,
      devicesInvestment,
      installAndMobilityTotal,
      cleanShipping,
      freeByVolume,
      freeByPromo,
      licenseYear1Cost,
      totalInitialOutlay,
      grossSalesRevenue,
      grossMarginBeforeCosts,
      netOperatingMarginYear1,
      roiPercent,
      salesMarginPercent,
      renewalClientRevenue,
      renewalB2BCost,
      renewalLicenseYear2,
      renewalGrossMargin,
      renewalNetAnnualIncome,
    };
  }, [quantities, installCosts, shippingCost, applyLaunchPromo, renewalMode, plans, licenseCfg]);

  const summaryMessage = useMemo(() => {
    const licenseReason = calc.freeByVolume
      ? 'GRATIS Año 1 (compra ≥ 5 dispositivos)'
      : calc.freeByPromo
      ? 'GRATIS Año 1 (Promoción lanzamiento 3 primeros socios)'
      : `${formatPEN(licenseCfg.annualPrice)} (Licencia anual distribuidor)`;

    return [
      `Hola ${BRAND_CONFIG.companyName}, deseo postular al Programa de Socios Distribuidores B2B con esta proyección:`,
      `• Kits seleccionados: ${quantities.personal} Personal + ${quantities.seguridad_plus} Seguridad Plus + ${quantities.empresarial} Empresarial (Total: ${calc.totalUnits} equipos)`,
      `• Inversión en dispositivos mayoristas: ${formatPEN(calc.devicesInvestment)}`,
      `• Licencia Año 1: ${licenseReason}`,
      `• Envío estimado referido: ${formatPEN(calc.cleanShipping)} (a cotizar según destino)`,
      `• Modalidad renovaciones Año 2+: ${renewalMode === 'anual' ? 'Anual B2B' : 'Mensual B2B'}`,
      `Solicito coordinación comercial y disponibilidad de stock.`,
    ].join('\n');
  }, [quantities, calc, licenseCfg.annualPrice, renewalMode]);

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
            <span>Calculadora Interactiva de Rentabilidad B2B</span>
          </div>
          <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Simula tu inversión, margen y renovaciones anuales.
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-3xl">
            Ajusta las cantidades por plan, tus gastos estimados de instalación/movilidad y envío
            para visualizar una proyección transparente de tu negocio como socio distribuidor.
          </p>
        </div>

        {/* Escenarios rápidos */}
        <div className="flex flex-wrap gap-2">
          {[
            {
              label: '1 Plus (Referencia)',
              quantities: { personal: 0, seguridad_plus: 1, empresarial: 0 },
              promo: true,
            },
            {
              label: 'Promo 3 Equipos',
              quantities: { personal: 1, seguridad_plus: 2, empresarial: 0 },
              promo: true,
            },
            {
              label: 'Pack 5 (Licencia Gratis)',
              quantities: { personal: 2, seguridad_plus: 2, empresarial: 1 },
              promo: false,
            },
            {
              label: 'Cartera 12 Equipos',
              quantities: { personal: 4, seguridad_plus: 5, empresarial: 3 },
              promo: false,
            },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-[11px] font-semibold text-slate-200 transition-all cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* COLUMNA IZQUIERDA: CONTROLES INTERACTIVOS */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Cantidades por cada plan */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
                1. Selecciona cantidad de kits por plan
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-500/20 text-sky-300">
                Total: {calc.totalUnits} {calc.totalUnits === 1 ? 'equipo' : 'equipos'}
              </span>
            </div>

            <div className="space-y-3">
              {plans.map((p) => {
                const qty = quantities[p.id] || 0;
                return (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-white">{p.name}</p>
                        <span className="text-[11px] text-slate-400">({p.equipment})</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Mayorista: <strong className="text-white">{formatPEN(p.wholesalePrice)}</strong>{' '}
                        <span className="text-slate-500">·</span> Sugerido:{' '}
                        <strong className="text-sky-300">{formatPEN(p.suggestedPublicPrice)}</strong>{' '}
                        <span className="text-slate-500">·</span> Bruto:{' '}
                        <strong className="text-emerald-400">{formatPEN(p.grossMarginPerSale)}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, qty - 1)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm cursor-pointer transition-colors"
                        aria-label={`Disminuir ${p.name}`}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        value={qty}
                        onChange={(e) => updateQty(p.id, e.target.value)}
                        className="w-16 text-center py-1.5 rounded-xl bg-[#0B0F17] border border-white/20 text-white text-sm font-bold focus:outline-none focus:border-sky-400"
                      />
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, qty + 1)}
                        className="w-8 h-8 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer transition-colors"
                        aria-label={`Aumentar ${p.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Gastos de instalación, movilidad y envío */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Wrench className="w-3.5 h-3.5" />
              <span>2. Gastos operativos estimados (instalación, movilidad y envío)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {plans.map((p) => (
                <div key={`inst-${p.id}`} className="p-3 rounded-xl bg-[#0B0F17]/80 border border-white/10">
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Inst. + movilidad ({p.name})
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">
                      S/
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={1000}
                      value={installCosts[p.id]}
                      onChange={(e) =>
                        setInstallCosts((prev) => ({
                          ...prev,
                          [p.id]: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-white text-xs font-bold focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <span className="block text-[10px] text-slate-400 mt-1">por unidad instalada</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#0B0F17]/80 border border-white/10">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5">
                  <Truck className="w-3.5 h-3.5 text-sky-300" />
                  <span>Costo total de envío estimado (S/)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">
                    S/
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    value={shippingCost}
                    onChange={(e) => {
                      setShippingTouched(true);
                      setShippingCost(Math.max(0, Number(e.target.value) || 0));
                    }}
                    className="w-full pl-8 pr-3 py-2 rounded-lg bg-white/[0.06] border border-white/15 text-white text-sm font-bold focus:outline-none focus:border-sky-400"
                  />
                </div>
                <span className="block text-[10px] text-slate-400 mt-1">
                  El envío se cotiza por separado según destino y cantidad.
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0F17]/80 border border-white/10 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Modalidad renovación Año 2+</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'anual', label: 'Anual (Ahorro)' },
                    { id: 'mensual', label: 'Mensual (×12)' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setRenewalMode(m.id)}
                      className={`py-2 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                        renewalMode === m.id
                          ? 'bg-sky-500 text-slate-950 border-sky-400'
                          : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <span className="block text-[10px] text-slate-400 mt-1.5">
                  Alternativas excluyentes tras los 12 meses incluidos.
                </span>
              </div>
            </div>
          </div>

          {/* 3. Condiciones de Licencia Gratuita Año 1 */}
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Licencia Distribuidor Año 1 ({formatPEN(licenseCfg.annualPrice)}/año por distribuidor)</span>
              </div>
              <p className="text-[11px] text-slate-300">
                {calc.freeByVolume ? (
                  <span className="text-emerald-300 font-semibold">
                    ✓ Aplicada GRATIS automáticamente por compra inicial de {licenseCfg.freeMinUnits} o más dispositivos.
                  </span>
                ) : (
                  <>
                    Gratis comprando 5+ equipos o activando la promoción de lanzamiento (primeros 3 socios).
                  </>
                )}
              </p>
            </div>

            {calc.freeByVolume ? (
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold shrink-0 self-start sm:self-center">
                ✓ Gratis (≥ 5 und.)
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setApplyLaunchPromo((v) => !v)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 border self-start sm:self-center ${
                  applyLaunchPromo
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
                }`}
              >
                {applyLaunchPromo ? '✓ Promo Lanzamiento Activa' : 'Aplicar Promo (3 primeros)'}
              </button>
            )}
          </div>
        </div>

        {/* COLUMNA DERECHA: RESUMEN FINANCIERO Y RESULTADOS */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Proyección Año 1 · Venta de Kits
                </span>
                <h4 className="text-lg font-bold text-white">Resultado Comercial Estimado</h4>
              </div>
              <PackageCheck className="w-6 h-6 text-emerald-400" />
            </div>

            {/* Desglose Inversión */}
            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Inversión en dispositivos ({calc.totalUnits} kits):</dt>
                <dd className="font-bold text-white">{formatPEN(calc.devicesInvestment)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Instalación y movilidad estimada:</dt>
                <dd className="font-semibold text-slate-200">{formatPEN(calc.installAndMobilityTotal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Envío estimado del lote:</dt>
                <dd className="font-semibold text-slate-200">{formatPEN(calc.cleanShipping)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-300">Licencia de distribuidor (Año 1):</dt>
                <dd className={`font-bold ${calc.licenseYear1Cost === 0 ? 'text-emerald-400' : 'text-white'}`}>
                  {calc.licenseYear1Cost === 0 ? 'S/ 0 (GRATIS)' : formatPEN(calc.licenseYear1Cost)}
                </dd>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm">
                <dt className="font-bold text-slate-200">Inversión total estimada Año 1:</dt>
                <dd className="font-extrabold text-white">{formatPEN(calc.totalInitialOutlay)}</dd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <dt className="font-bold text-sky-300">Ingresos potenciales por ventas:</dt>
                <dd className="font-extrabold text-sky-300">{formatPEN(calc.grossSalesRevenue)}</dd>
              </div>
            </dl>

            {/* KPIs Principales Año 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/35">
                <span className="text-[11px] font-semibold text-emerald-200 block">
                  Margen comercial estimado
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block mt-0.5">
                  {formatPEN(calc.netOperatingMarginYear1)}
                </span>
                <span className="text-[10px] text-emerald-200/80 block mt-0.5">
                  Bruto antes de gastos: {formatPEN(calc.grossMarginBeforeCosts)}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-400/35">
                <span className="text-[11px] font-semibold text-sky-200 block">
                  Rentabilidad estimada
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-white block mt-0.5">
                  {calc.roiPercent.toFixed(1)}%
                </span>
                <span className="text-[10px] text-sky-200/80 block mt-0.5">
                  ROI s/ inversión · Margen {calc.salesMarginPercent.toFixed(1)}%
                </span>
              </div>
            </div>

            {/* Bloque Ingresos Recurrentes Año 2+ */}
            <div className="p-4 rounded-2xl bg-[#0B0F17] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                  <TrendingUp className="w-4 h-4" />
                  <span>Ingresos Recurrentes · Renovaciones (Año 2+)</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                  {renewalMode === 'anual' ? 'B2B Anual' : 'B2B Mensual ×12'}
                </span>
              </div>
              <div className="space-y-1 text-[11px] text-slate-300">
                <div className="flex justify-between">
                  <span>Cobro renovaciones a clientes ({calc.totalUnits} und.):</span>
                  <span className="font-semibold text-white">{formatPEN(calc.renewalClientRevenue)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Costo renovación B2B plataforma + SIM:</span>
                  <span className="font-semibold text-slate-200">−{formatPEN(calc.renewalB2BCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Renovación licencia anual distribuidor:</span>
                  <span className="font-semibold text-slate-200">−{formatPEN(calc.renewalLicenseYear2)}</span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs font-bold text-slate-200">Utilidad recurrente neta / año:</span>
                <span
                  className={`text-xl font-extrabold ${
                    calc.renewalNetAnnualIncome >= 0 ? 'text-sky-300' : 'text-amber-300'
                  }`}
                >
                  {formatPEN(calc.renewalNetAnnualIncome)}
                </span>
              </div>
            </div>

            {/* Descargo legal obligatorio */}
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 flex items-start gap-2 text-[11px] text-amber-100/90 leading-relaxed">
              <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                <strong>Aviso importante:</strong> Los montos, márgenes y porcentajes calculados son{' '}
                <strong>estimaciones comerciales referenciales</strong> basadas en precios sugeridos y costos
                ingresados; <strong>no están garantizados</strong> y dependen de tu gestión comercial y operativa.
              </span>
            </div>

            {/* CTAs Distribuidor */}
            <div className="space-y-2 pt-1">
              <a
                href={buildWhatsAppUrl(summaryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Convertirme en Socio Distribuidor</span>
              </a>
              <a
                href={buildMailtoUrl(
                  `Postulación Socio Distribuidor B2B (${calc.totalUnits} equipos) — CopAI GPS`,
                  summaryMessage
                )}
                className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4 text-sky-300" />
                <span>Solicitar Dossier Comercial por Correo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
