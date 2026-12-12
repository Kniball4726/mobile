import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  formatIvaConditionLabel,
  getComprobanteLetter,
} from '../constants/fiscal.constants';
import {
  calculateCartTotals,
  calculatePaymentBalance,
  parseDiscountInput,
} from '../modules/pos/utils/pos-calculations';
import {
  buildPaymentsPayload,
  buildPrintableItems,
  buildSharedSaleData,
} from '../modules/pos/utils/pos-checkout-payload';
import { getProductStockStatus } from '../modules/products/utils/product-price';
import { mergeById } from '../utils/catalog-merge';
import { generateQrSvg } from '../utils/qr-svg';
import { buildWhatsAppReceiptUrl } from '../utils/receipt-printer';

describe('Mobile POS Calculations, Split Payments, Local QR & Receipt', () => {
  it('construye payloads de venta y recibo sin cambiar unidades ni referencias', () => {
    const cart = [
      {
        product: {
          _id: 'p1',
          externalId: null,
          categoryId: 'c1',
          sku: 'SKU-1',
          barcode: null,
          name: 'Producto',
          price: 100,
          priceCents: 10000,
          taxRateBasisPoints: 2100,
          stock: 10,
          unit: 'UNIT' as const,
          isActive: true,
        },
        quantity: 2,
      },
    ];

    const shared = buildSharedSaleData({
      cart,
      generalDiscountPercent: 10,
      selectedCustomer: null,
      applyCrmDiscount: false,
      paymentLabel: 'Tarjeta',
      isCardPayment: true,
      selectedCardPlan: '1 pago',
      customerSearch: '',
      defaultCustomerLabel: 'Consumidor Final',
      remitoNumber: 'R-1',
    });
    const payments = buildPaymentsPayload({
      splitPayments: [],
      isCashPayment: false,
      cashTenderedPesos: null,
      selectedPayOption: {
        label: 'Tarjeta',
        backendMethod: 'CARD',
      },
      paymentLabel: 'Tarjeta',
      targetTotalCents: 18000,
      defaultReference: shared.reference,
    });
    const printableItems = buildPrintableItems(cart, 10);

    assert.deepEqual(shared.items, [
      {
        productId: 'p1',
        quantity: 2,
        customPriceCents: 10000,
        discountPercentage: 10,
      },
    ]);
    assert.equal(shared.reference, 'Tarjeta | Plan: 1 pago | Consumidor Final | Remito: R-1');
    assert.equal(payments.backendPayments[0].amountCents, 18000);
    assert.equal(payments.backendPayments[0].method, 'CARD');
    assert.equal(printableItems[0].lineTotalPesos, 180);
  });

  it('calcula correctamente subtotales, descuentos y recargos en carrito', () => {
    assert.equal(parseDiscountInput('-15'), 15);
    assert.equal(parseDiscountInput('+10'), -10);
    assert.equal(parseDiscountInput('150'), 100);

    const totals = calculateCartTotals(
      [
        {
          product: {
            _id: 'p1',
            externalId: null,
            categoryId: 'c1',
            sku: 'WHEY-1',
            barcode: '7790001',
            name: 'Whey Protein 1kg',
            price: 10000,
            priceCents: 1000000,
            taxRateBasisPoints: 2100,
            stock: 20,
            unit: 'UNIT',
            isActive: true,
          },
          quantity: 2,
        },
      ],
      10,
    );

    assert.equal(totals.grossPesos, 20000);
    assert.equal(totals.discountPesos, 2000);
    assert.equal(totals.finalTotalPesos, 18000);
  });

  it('calcula vuelto exacto en efectivo único y saldo cubierto en pagos combinados (split)', () => {
    const singleCash = calculatePaymentBalance({
      totalPesos: 12500,
      splitPayments: [],
      cashTenderedPesos: 20000,
      isPrimaryCash: true,
    });
    assert.equal(singleCash.isCovered, true);
    assert.equal(singleCash.remainingPesos, 0);
    assert.equal(singleCash.changeDuePesos, 7500);

    const insufficient = calculatePaymentBalance({
      totalPesos: 12500,
      splitPayments: [],
      cashTenderedPesos: 10000,
      isPrimaryCash: true,
    });
    assert.equal(insufficient.isCovered, false);
    assert.equal(insufficient.remainingPesos, 2500);

    const splitCovered = calculatePaymentBalance({
      totalPesos: 18000,
      splitPayments: [
        {
          id: '1',
          paymentLabel: 'Efectivo',
          backendMethod: 'CASH',
          amountPesos: 10000,
        },
        {
          id: '2',
          paymentLabel: 'QR mercado pago',
          backendMethod: 'TRANSFER',
          amountPesos: 8000,
        },
      ],
    });
    assert.equal(splitCovered.isCovered, true);
    assert.equal(splitCovered.totalPaidPesos, 18000);
    assert.equal(splitCovered.changeDuePesos, 0);
  });

  it('genera QR SVG localmente para URL normativa de AFIP RG 4291 sin servicios externos', () => {
    const afipUrl =
      'https://www.afip.gob.ar/fe/qr/?p=eyJ2ZXIiOjEsImZlY2hhIjoiMjAyNi0xMS0yNyIsImN1aXQiOjIwMzAxMjM0NTYzLCJwdG9WdGEiOjEsInRpcG9DbXAiOjYsIm5yb0NtcCI6MSwiaW1wb3J0ZSI6MTIxMCwibW9uZWRhIjoiUEVTIiwiY3R6IjoxLCJ0aXBvRG9jUmVjIjo5OSwibnJvRG9jUmVjIjowLCJ0aXBvQ29kQXV0IjoiRSIsImNvZEF1dCI6NzY0NTAxMjM0NTY3ODl9';
    const svg = generateQrSvg(afipUrl, 2);
    assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
    assert.ok(svg.includes('<path d="'));
    assert.ok(svg.endsWith('</svg>'));
  });

  it('arma link de WhatsApp con detalle de comprobante, CAE y link AFIP', () => {
    const url = buildWhatsAppReceiptUrl({
      brandName: 'JustiMobile Test',
      receiptNumber: 'POS-20261127-ABCDEF',
      dateFormatted: '27/11/2026 22:00',
      customerLabel: 'Juan Pérez',
      items: [
        {
          name: 'Creatina 300g',
          quantity: 1,
          unitPricePesos: 15000,
          lineTotalPesos: 15000,
        },
      ],
      totalPesos: 15000,
      payments: [{ label: 'Efectivo', amountPesos: 15000 }],
      afipInvoice: {
        cae: '76450123456789',
        caeVto: '20261205',
        cbteTipo: 6,
        puntoVenta: 1,
        cbteNumero: 42,
        docTipo: 99,
        docNro: '0',
        qrData: 'https://www.afip.gob.ar/fe/qr/?p=abc',
      },
    });
    assert.ok(url.startsWith('https://wa.me/?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes('POS-20261127-ABCDEF'));
    assert.ok(decoded.includes('CAE: 76450123456789'));
    assert.ok(decoded.includes('0001-00000042'));
  });

  it('mergeById aplica delta incremental updatedSince y depura ítems inactivos', () => {
    const existing = [
      { _id: '1', name: 'Proteína A', price: 100, isActive: true },
      { _id: '2', name: 'Creatina B', price: 200, isActive: true },
    ];
    const delta = [
      { _id: '2', name: 'Creatina B', price: 250, isActive: true },
      { _id: '3', name: 'BCAA C', price: 300, isActive: true },
      { _id: '1', name: 'Proteína A', price: 100, isActive: false },
    ];

    const merged = mergeById(existing, delta, true);
    assert.equal(merged.length, 2);
    assert.equal(merged.find((p) => p._id === '1'), undefined);
    assert.equal(merged.find((p) => p._id === '2')?.price, 250);
    assert.equal(merged.find((p) => p._id === '3')?.name, 'BCAA C');
  });

  it('formatea condición IVA, letra de comprobante y estado de stock crítico', () => {
    assert.equal(formatIvaConditionLabel('RESPONSABLE_INSCRIPTO'), 'Resp. Inscripto');
    assert.equal(formatIvaConditionLabel('MONOTRIBUTO'), 'Monotributo');
    assert.equal(formatIvaConditionLabel(undefined), 'Consumidor Final');
    assert.equal(getComprobanteLetter('Factura A'), 'A');
    assert.equal(getComprobanteLetter('Nota de Venta'), 'NV');

    const baseProd = {
      _id: 'p2',
      externalId: null,
      categoryId: 'c1',
      sku: 'SKU-1',
      barcode: null,
      name: 'Test',
      price: 10,
      priceCents: 1000,
      taxRateBasisPoints: 2100,
      minStockAlert: 5,
      trackInventory: true,
      unit: 'UNIT' as const,
      isActive: true,
    };

    assert.equal(getProductStockStatus({ ...baseProd, stock: 0 }).isOut, true);
    assert.equal(getProductStockStatus({ ...baseProd, stock: 4 }).isLow, true);
    assert.equal(getProductStockStatus({ ...baseProd, stock: 12 }).isLowOrOut, false);
    assert.equal(
      getProductStockStatus({ ...baseProd, stock: 0, trackInventory: false }).isLowOrOut,
      false,
    );
  });
});
