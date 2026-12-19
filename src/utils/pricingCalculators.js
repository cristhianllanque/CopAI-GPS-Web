import {
  BRAND_CONFIG,
  B2C_CONFIGURATOR_RULES,
  B2C_AUTO_PLANS,
  B2C_MOTO_PLANS,
  DISTRIBUTOR_PROGRAM,
} from '../config/catalogConfig.js';

export function formatPEN(amount) {
  const num = Number(amount) || 0;
  const sign = num < 0 ? '-' : '';
  return `${sign}S/ ${Math.abs(Math.round(num)).toLocaleString('es-PE')}`;
}

/**
 * Calcula la configuración modular B2C (Sección 4)
 * Permite activar Botón SOS y Bloqueo Remoto Seguro de forma 100% independiente.
 */
export function calculateB2CConfiguration({
  vehicleType = 'auto',
  includeSos = false,
  includeImmobilizer = false,
  isEnterprise = false,
  quantity = 1,
  vehicleSubtype = '',
}) {
  const cleanQty = Math.max(1, Math.min(100, Number(quantity) || 1));
  const isMoto = vehicleType === 'moto';
  const rules = isMoto ? B2C_CONFIGURATOR_RULES.moto : B2C_CONFIGURATOR_RULES.auto;

  // Caso Plan Empresarial (solo disponible en Autos / Transporte / Flotas)
  if (!isMoto && isEnterprise) {
    const emp = rules.enterprisePlan;
    const planMeta = B2C_AUTO_PLANS.find((p) => p.id === 'empresarial');
    return {
      vehicleType: 'auto',
      vehicleTypeLabel: rules.shortLabel,
      vehicleSubtype: vehicleSubtype || rules.subtypes[4],
      planId: 'empresarial',
      planName: emp.name,
      hardwareModel: emp.hardwareModel,
      includeSos: true,
      includeImmobilizer: true,
      isEnterprise: true,
      quantity: cleanQty,
      unitInitialPrice: emp.initialPrice,
      unitAnnualRenewal: emp.annualRenewal,
      totalInitialPrice: emp.initialPrice * cleanQty,
      totalAnnualRenewal: emp.annualRenewal * cleanQty,
      addonsSelected: ['Botón SOS físico', 'Bloqueo remoto seguro (inmovilización segura)', 'Administración empresarial de flotas'],
      features: planMeta ? planMeta.features : [],
    };
  }

  const sosOn = Boolean(includeSos);
  const immOn = Boolean(includeImmobilizer);

  const unitInitialPrice =
    rules.baseInitialPrice +
    (sosOn ? rules.sosInitialAddon : 0) +
    (immOn ? rules.immobilizerInitialAddon : 0);

  const unitAnnualRenewal =
    rules.baseAnnualRenewal +
    (sosOn ? rules.sosAnnualAddon : 0) +
    (immOn ? rules.immobilizerAnnualAddon : 0);

  let planId;
  let planName;
  if (isMoto) {
    if (!sosOn && !immOn) {
      planId = 'moto_personal';
      planName = 'Moto Personal';
    } else if (sosOn && !immOn) {
      planId = 'moto_personal_sos';
      planName = 'Moto Personal SOS';
    } else if (!sosOn && immOn) {
      planId = 'moto_seguridad_plus';
      planName = 'Moto Seguridad Plus';
    } else {
      planId = 'moto_seguridad_total';
      planName = 'Moto Seguridad Total';
    }
  } else {
    if (!sosOn && !immOn) {
      planId = 'auto_personal';
      planName = 'Personal';
    } else if (sosOn && !immOn) {
      planId = 'auto_personal_sos';
      planName = 'Personal SOS';
    } else if (!sosOn && immOn) {
      planId = 'auto_seguridad_plus';
      planName = 'Seguridad Plus';
    } else {
      planId = 'auto_seguridad_total';
      planName = 'Seguridad Total';
    }
  }

  const catalogList = isMoto ? B2C_MOTO_PLANS : B2C_AUTO_PLANS;
  const planMeta = catalogList.find((p) => p.id === planId);

  const addonsSelected = [];
  if (sosOn) addonsSelected.push('Botón SOS');
  if (immOn) addonsSelected.push('Bloqueo remoto seguro (inmovilización segura)');

  return {
    vehicleType: isMoto ? 'moto' : 'auto',
    vehicleTypeLabel: rules.shortLabel,
    vehicleSubtype: vehicleSubtype || rules.subtypes[0],
    planId,
    planName,
    hardwareModel: rules.hardwareModel,
    includeSos: sosOn,
    includeImmobilizer: immOn,
    isEnterprise: false,
    quantity: cleanQty,
    unitInitialPrice,
    unitAnnualRenewal,
    totalInitialPrice: unitInitialPrice * cleanQty,
    totalAnnualRenewal: unitAnnualRenewal * cleanQty,
    addonsSelected,
    features: planMeta ? planMeta.features : [],
  };
}

/**
 * Genera el mensaje estructurado de WhatsApp para el configurador B2C (Sección 4)
 */
export function buildB2CWhatsAppMessage(config) {
  const addonsLine =
    config.addonsSelected && config.addonsSelected.length > 0
      ? config.addonsSelected.join(' + ')
      : 'Sin adicionales (plan base)';

  return [
    `Hola ${BRAND_CONFIG.companyName}, deseo cotizar CopAI GPS:`,
    `• Vehículo: ${config.vehicleTypeLabel} (${config.vehicleSubtype})`,
    `• Plan seleccionado: ${config.planName} (${config.hardwareModel})`,
    `• Adicionales: ${addonsLine}`,
    config.quantity > 1 ? `• Cantidad: ${config.quantity} vehículos` : null,
    `• Precio inicial (12 meses incluidos): ${formatPEN(config.totalInitialPrice)}${
      config.quantity > 1 ? ` (${formatPEN(config.unitInitialPrice)} c/u)` : ''
    }`,
    `• Renovación anual (desde 2do año): ${formatPEN(config.totalAnnualRenewal)}/año${
      config.quantity > 1 ? ` (${formatPEN(config.unitAnnualRenewal)} c/u)` : ''
    }`,
    `Quedo atento(a) para validar compatibilidad e instalación.`,
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Calcula la simulación comercial B2B para distribuidores (Sección 9)
 * Fórmulas exactas:
 *  - Inversión = costo mayorista de equipos + envío + licencia aplicable
 *  - Ingresos = Σ (cantidad × precio público sugerido)
 *  - Margen estimado = Ingresos − Inversión
 *  - Rentabilidad (%) = (Margen estimado / Inversión) × 100
 *  - Margen recurrente anual = renovaciones públicas − renovaciones mayoristas − licencia anual (S/ 300)
 *  - Gastos opcionales del distribuidor NO se descuentan automáticamente (default 0).
 */
export function calculateB2BSimulation({
  mode = 'kit', // 'esencial' | 'kit'
  items = [], // [{ productId, quantity, targetPlanId? }]
  shippingCost = DISTRIBUTOR_PROGRAM.defaultShippingReference,
  licenseMode = 'pago', // 'pago' | 'promo_3_primeros' | 'vigente'
  renewalMode = 'anual', // 'anual' | 'mensual'
  optionalExtraExpenses = 0,
}) {
  const kitById = Object.fromEntries(DISTRIBUTOR_PROGRAM.kitMode.products.map((p) => [p.id, p]));
  const essById = Object.fromEntries(DISTRIBUTOR_PROGRAM.essentialMode.products.map((p) => [p.id, p]));
  const licenseCfg = DISTRIBUTOR_PROGRAM.license;

  let totalUnits = 0;
  let wholesaleEquipmentCost = 0;
  let revenue = 0;
  let renewalPublicTotal = 0;
  let renewalWholesaleTotal = 0;
  const lineBreakdown = [];

  for (const rawItem of items) {
    const qty = Math.max(0, Math.min(500, Math.floor(Number(rawItem.quantity) || 0)));
    if (qty <= 0) continue;

    if (mode === 'esencial') {
      const essProd = essById[rawItem.productId];
      if (!essProd) continue;
      const targetPlan =
        kitById[rawItem.targetPlanId] || kitById[essProd.defaultTargetPlanId] || kitById.auto_personal;

      const lineCost = qty * essProd.distributorPrice;
      const lineRevenue = qty * targetPlan.suggestedPublicPrice;
      const lineRenewalPublic = qty * targetPlan.renewalAnnualPublic;
      const lineRenewalWholesale =
        renewalMode === 'anual'
          ? qty * targetPlan.renewalAnnualB2B
          : qty * targetPlan.renewalMonthlyB2B * 12;

      totalUnits += qty;
      wholesaleEquipmentCost += lineCost;
      revenue += lineRevenue;
      renewalPublicTotal += lineRenewalPublic;
      renewalWholesaleTotal += lineRenewalWholesale;

      lineBreakdown.push({
        label: `${essProd.name} (ref. ${targetPlan.name})`,
        quantity: qty,
        unitWholesale: essProd.distributorPrice,
        unitPublic: targetPlan.suggestedPublicPrice,
        lineCost,
        lineRevenue,
      });
    } else {
      const kitProd = kitById[rawItem.productId];
      if (!kitProd) continue;

      const lineCost = qty * kitProd.distributorPrice;
      const lineRevenue = qty * kitProd.suggestedPublicPrice;
      const lineRenewalPublic = qty * kitProd.renewalAnnualPublic;
      const lineRenewalWholesale =
        renewalMode === 'anual'
          ? qty * kitProd.renewalAnnualB2B
          : qty * kitProd.renewalMonthlyB2B * 12;

      totalUnits += qty;
      wholesaleEquipmentCost += lineCost;
      revenue += lineRevenue;
      renewalPublicTotal += lineRenewalPublic;
      renewalWholesaleTotal += lineRenewalWholesale;

      lineBreakdown.push({
        label: kitProd.name,
        quantity: qty,
        unitWholesale: kitProd.distributorPrice,
        unitPublic: kitProd.suggestedPublicPrice,
        lineCost,
        lineRevenue,
      });
    }
  }

  const cleanShipping = totalUnits > 0 ? Math.max(0, Number(shippingCost) || 0) : 0;
  const cleanOptionalExpenses = totalUnits > 0 ? Math.max(0, Number(optionalExtraExpenses) || 0) : 0;

  // Exoneración automática si compra inicial >= 5 equipos (salvo que ya tenga licencia vigente)
  const freeByVolume = totalUnits >= licenseCfg.freeMinUnits && licenseMode !== 'vigente';
  const freeByLaunchPromo = !freeByVolume && licenseMode === 'promo_3_primeros';
  const hasActiveLicense = licenseMode === 'vigente';

  const licenseYear1Cost =
    totalUnits === 0 || freeByVolume || freeByLaunchPromo || hasActiveLicense
      ? 0
      : licenseCfg.annualPrice;

  // Fórmulas oficiales Sección 9 (sin descontar gastos propios automáticamente)
  const investment = wholesaleEquipmentCost + cleanShipping + licenseYear1Cost;
  const estimatedMargin = revenue - investment;
  const roiPercent = investment > 0 ? (estimatedMargin / investment) * 100 : 0;

  // Vista opcional si el distribuidor introduce sus propios gastos
  const investmentWithOptional = investment + cleanOptionalExpenses;
  const estimatedMarginWithOptional = revenue - investmentWithOptional;
  const roiPercentWithOptional =
    investmentWithOptional > 0 ? (estimatedMarginWithOptional / investmentWithOptional) * 100 : 0;

  // Renovaciones Año 2+: siempre incluye renovación de licencia profesional S/ 300/año
  const renewalLicenseAnnual = totalUnits > 0 ? licenseCfg.annualPrice : 0;
  const recurringAnnualMargin =
    renewalPublicTotal - renewalWholesaleTotal - renewalLicenseAnnual;

  return {
    mode,
    totalUnits,
    lineBreakdown,
    wholesaleEquipmentCost,
    shippingCost: cleanShipping,
    freeByVolume,
    freeByLaunchPromo,
    hasActiveLicense,
    licenseYear1Cost,
    investment,
    revenue,
    estimatedMargin,
    roiPercent,
    optionalExtraExpenses: cleanOptionalExpenses,
    investmentWithOptional,
    estimatedMarginWithOptional,
    roiPercentWithOptional,
    renewalMode,
    renewalPublicTotal,
    renewalWholesaleTotal,
    renewalLicenseAnnual,
    recurringAnnualMargin,
  };
}

/**
 * Genera el mensaje estructurado de WhatsApp para distribuidores B2B
 */
export function buildB2BWhatsAppMessage(sim) {
  const modeLabel =
    sim.mode === 'esencial' ? 'Modalidad A: Equipo Esencial' : 'Modalidad B: Kit Completo';
  const licenseLabel = sim.freeByVolume
    ? 'GRATIS Año 1 (exoneración por ≥ 5 equipos)'
    : sim.freeByLaunchPromo
    ? 'GRATIS Año 1 (promoción 3 primeros distribuidores aprobados)'
    : sim.hasActiveLicense
    ? 'Licencia vigente'
    : `${formatPEN(sim.licenseYear1Cost)} (Licencia profesional anual)`;

  const itemsText =
    sim.lineBreakdown.length > 0
      ? sim.lineBreakdown.map((l) => `  - ${l.quantity}× ${l.label} (${formatPEN(l.unitWholesale)} c/u)`).join('\n')
      : '  - Por definir en asesoría';

  return [
    `Hola ${BRAND_CONFIG.companyName}, deseo postular al Programa de Socios Distribuidores B2B:`,
    `• Modalidad elegida: ${modeLabel}`,
    `• Equipos simulados (${sim.totalUnits} und.):`,
    itemsText,
    `• Envío referencial ingresado: ${formatPEN(sim.shippingCost)} (sujeto a cotización por destino)`,
    `• Licencia profesional: ${licenseLabel}`,
    `• Inversión estimada: ${formatPEN(sim.investment)}`,
    `• Renovaciones Año 2+: Modalidad ${sim.renewalMode === 'anual' ? 'Anual socio' : 'Mensual socio'}`,
    `Solicito información y validación para iniciar como distribuidor.`,
  ].join('\n');
}
