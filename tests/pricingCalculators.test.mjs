import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BRAND_CONFIG,
  B2C_AUTO_PLANS,
  B2C_MOTO_PLANS,
  DISTRIBUTOR_PROGRAM,
  ENTERPRISE_ADDON_SERVICES,
  VALIDATED_HARDWARE_MODELS,
  buildWhatsAppUrl,
} from '../src/config/catalogConfig.js';
import {
  calculateB2CConfiguration,
  buildB2CWhatsAppMessage,
  calculateB2BSimulation,
  buildB2BWhatsAppMessage,
} from '../src/utils/pricingCalculators.js';

test('Ningún precio comercial en el catálogo termina en 9', () => {
  const allPrices = [
    ...B2C_AUTO_PLANS.flatMap((p) => [p.initialPrice, p.annualRenewal]),
    ...B2C_MOTO_PLANS.flatMap((p) => [p.initialPrice, p.annualRenewal]),
    ...DISTRIBUTOR_PROGRAM.essentialMode.products.map((p) => p.distributorPrice),
    ...DISTRIBUTOR_PROGRAM.kitMode.products.flatMap((p) => [
      p.distributorPrice,
      p.suggestedPublicPrice,
      p.renewalMonthlyB2B,
      p.renewalAnnualB2B,
      p.renewalAnnualPublic,
    ]),
    DISTRIBUTOR_PROGRAM.license.annualPrice,
    DISTRIBUTOR_PROGRAM.defaultShippingReference,
    ...ENTERPRISE_ADDON_SERVICES.map((s) => s.priceValue).filter((v) => typeof v === 'number'),
  ];

  for (const price of allPrices) {
    assert.notEqual(price % 10, 9, `Precio comercial termina en 9: ${price}`);
  }
});

test('Configurador B2C Autos: todas las combinaciones independientes (SOS y Bloqueo) + Empresarial', () => {
  // Base Personal
  const base = calculateB2CConfiguration({ vehicleType: 'auto', includeSos: false, includeImmobilizer: false });
  assert.equal(base.planName, 'Personal');
  assert.equal(base.unitInitialPrice, 750);
  assert.equal(base.unitAnnualRenewal, 310);

  // Solo SOS (sin bloqueo remoto)
  const sosOnly = calculateB2CConfiguration({ vehicleType: 'auto', includeSos: true, includeImmobilizer: false });
  assert.equal(sosOnly.planName, 'Personal SOS');
  assert.equal(sosOnly.unitInitialPrice, 850);
  assert.equal(sosOnly.unitAnnualRenewal, 350);

  // Solo Bloqueo remoto seguro (sin SOS)
  const immOnly = calculateB2CConfiguration({ vehicleType: 'auto', includeSos: false, includeImmobilizer: true });
  assert.equal(immOnly.planName, 'Seguridad Plus');
  assert.equal(immOnly.unitInitialPrice, 1000);
  assert.equal(immOnly.unitAnnualRenewal, 490);

  // SOS + Bloqueo remoto seguro
  const total = calculateB2CConfiguration({ vehicleType: 'auto', includeSos: true, includeImmobilizer: true });
  assert.equal(total.planName, 'Seguridad Total');
  assert.equal(total.unitInitialPrice, 1100);
  assert.equal(total.unitAnnualRenewal, 530);

  // Empresarial (FMC130)
  const emp = calculateB2CConfiguration({ vehicleType: 'auto', isEnterprise: true });
  assert.equal(emp.planName, 'Empresarial');
  assert.equal(emp.hardwareModel, 'Teltonika FMC130');
  assert.equal(emp.unitInitialPrice, 1300);
  assert.equal(emp.unitAnnualRenewal, 590);
});

test('Configurador B2C Motocicletas: todas las combinaciones independientes (SOS y Bloqueo)', () => {
  const base = calculateB2CConfiguration({ vehicleType: 'moto', includeSos: false, includeImmobilizer: false });
  assert.equal(base.planName, 'Moto Personal');
  assert.equal(base.unitInitialPrice, 550);
  assert.equal(base.unitAnnualRenewal, 300);

  const sosOnly = calculateB2CConfiguration({ vehicleType: 'moto', includeSos: true, includeImmobilizer: false });
  assert.equal(sosOnly.planName, 'Moto Personal SOS');
  assert.equal(sosOnly.unitInitialPrice, 650);
  assert.equal(sosOnly.unitAnnualRenewal, 340);

  const immOnly = calculateB2CConfiguration({ vehicleType: 'moto', includeSos: false, includeImmobilizer: true });
  assert.equal(immOnly.planName, 'Moto Seguridad Plus');
  assert.equal(immOnly.unitInitialPrice, 700);
  assert.equal(immOnly.unitAnnualRenewal, 350);

  const total = calculateB2CConfiguration({ vehicleType: 'moto', includeSos: true, includeImmobilizer: true });
  assert.equal(total.planName, 'Moto Seguridad Total');
  assert.equal(total.unitInitialPrice, 800);
  assert.equal(total.unitAnnualRenewal, 390);
});

test('Mensaje y enlace de WhatsApp B2C incluyen vehículo, plan, adicionales, precio inicial y renovación', () => {
  const cfg = calculateB2CConfiguration({
    vehicleType: 'auto',
    vehicleSubtype: 'Minivan 16 pasajeros (Sprinter / Master / Hiace)',
    includeSos: true,
    includeImmobilizer: false,
    quantity: 1,
  });
  const msg = buildB2CWhatsAppMessage(cfg);
  const url = buildWhatsAppUrl(msg);
  assert.match(msg, /Minivan 16 pasajeros/);
  assert.match(msg, /Personal SOS/);
  assert.match(msg, /Botón SOS/);
  assert.match(msg, /S\/ 850/);
  assert.match(msg, /S\/ 350/);
  assert.ok(url.startsWith(`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=`));
});

test('Simulador B2B Modalidad Kit Completo: fórmulas exactas, envío S/ 15, exoneración >= 5 y renovaciones', () => {
  // Caso < 5 equipos con licencia de pago (S/ 300)
  const smallPaid = calculateB2BSimulation({
    mode: 'kit',
    items: [
      { productId: 'auto_personal', quantity: 2 }, // 2 * 330 = 660 | público 2 * 750 = 1500
      { productId: 'moto_plus', quantity: 1 },     // 1 * 420 = 420 | público 1 * 700 = 700
    ],
    shippingCost: 15,
    licenseMode: 'pago',
    renewalMode: 'anual',
  });
  assert.equal(smallPaid.totalUnits, 3);
  assert.equal(smallPaid.wholesaleEquipmentCost, 1080);
  assert.equal(smallPaid.licenseYear1Cost, 300);
  assert.equal(smallPaid.investment, 1080 + 15 + 300); // 1395
  assert.equal(smallPaid.revenue, 2200);
  assert.equal(smallPaid.estimatedMargin, 2200 - 1395); // 805
  assert.ok(Math.abs(smallPaid.roiPercent - (805 / 1395) * 100) < 0.001);
  // Renovaciones Año 2 (Anual): público (2*310 + 350 = 970) - mayorista (2*150 + 180 = 480) - licencia (300) = 190
  assert.equal(smallPaid.recurringAnnualMargin, 970 - 480 - 300);

  // Caso >= 5 equipos: exoneración automática de licencia Año 1
  const packFive = calculateB2BSimulation({
    mode: 'kit',
    items: [
      { productId: 'moto_personal', quantity: 1 }, // 360 / 550
      { productId: 'moto_plus', quantity: 1 },     // 420 / 700
      { productId: 'auto_personal', quantity: 1 }, // 330 / 750
      { productId: 'auto_plus', quantity: 1 },     // 430 / 1000
      { productId: 'empresarial', quantity: 1 },   // 550 / 1300
    ],
    shippingCost: 15,
    licenseMode: 'pago',
    renewalMode: 'anual',
  });
  assert.equal(packFive.totalUnits, 5);
  assert.equal(packFive.freeByVolume, true);
  assert.equal(packFive.licenseYear1Cost, 0);
  assert.equal(packFive.wholesaleEquipmentCost, 2090);
  assert.equal(packFive.investment, 2105);
  assert.equal(packFive.revenue, 4300);
  assert.equal(packFive.estimatedMargin, 2195);
  // Renovación anual pública: 300+350+310+490+590 = 2040; mayorista anual: 150+180+150+250+300 = 1030; menos licencia 300 = 710
  assert.equal(packFive.recurringAnnualMargin, 710);
});

test('Simulador B2B Modalidad Equipo Esencial + gastos propios opcionales (default 0) + renovación mensual', () => {
  const ess = calculateB2BSimulation({
    mode: 'esencial',
    items: [
      { productId: 'ess_fmc920', quantity: 3, targetPlanId: 'auto_personal' }, // 3*260=780 | pub 3*750=2250
      { productId: 'ess_fmc130', quantity: 2, targetPlanId: 'empresarial' },   // 2*320=640 | pub 2*1300=2600
    ],
    shippingCost: 15,
    licenseMode: 'pago', // >= 5 equipos -> exonerada automáticamente
    renewalMode: 'mensual',
    optionalExtraExpenses: 400,
  });
  assert.equal(ess.totalUnits, 5);
  assert.equal(ess.licenseYear1Cost, 0);
  assert.equal(ess.wholesaleEquipmentCost, 1420);
  assert.equal(ess.investment, 1435); // NO descuenta mano de obra automáticamente en inversión base
  assert.equal(ess.revenue, 4850);
  assert.equal(ess.estimatedMargin, 3415);
  assert.equal(ess.estimatedMarginWithOptional, 3415 - 400);
  // Renovación mensual ×12: público (3*310 + 2*590 = 2110) - mayorista (3*15*12 + 2*30*12 = 540 + 720 = 1260) - 300 = 550
  assert.equal(ess.recurringAnnualMargin, 550);

  const b2bMsg = buildB2BWhatsAppMessage(ess);
  assert.match(b2bMsg, /Equipo Esencial/);
  assert.match(b2bMsg, /Teltonika FMC920/);
  assert.match(b2bMsg, /Teltonika FMC130/);
});

test('Solo modelos Teltonika validados publicados en catálogo de hardware', () => {
  assert.deepEqual(
    VALIDATED_HARDWARE_MODELS.map((m) => m.id),
    ['fmc920', 'fmc130']
  );
});
