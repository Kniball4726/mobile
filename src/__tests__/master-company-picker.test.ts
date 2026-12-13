import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sortCompaniesForPicker } from '../modules/master/domain/company-picker';
import { CompanyRecord } from '../types/domain.types';

function makeCompany(overrides: Partial<CompanyRecord>): CompanyRecord {
  return {
    _id: 'c1',
    name: 'Empresa 1',
    legalName: 'Razón 1',
    cuit: '30-11111111-1',
    cuitFormatted: '30-11111111-1',
    status: 'ACTIVE',
    address: null,
    phone: null,
    email: null,
    branding: {},
    isDefault: false,
    afipEnabled: false,
    mercadoPagoEnabled: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('Orden de empresas para la pantalla de selección del rol MASTER', () => {
  it('ordena por defecto, luego activas, luego suspendidas, por nombre', () => {
    const companies = [
      makeCompany({ _id: 's2', name: 'Zeta', status: 'SUSPENDED' }),
      makeCompany({ _id: 'a2', name: 'Beta' }),
      makeCompany({ _id: 'a1', name: 'Alpha' }),
      makeCompany({
        _id: 'd1',
        name: 'Delta',
        isDefault: true,
        status: 'SUSPENDED',
      }),
      makeCompany({ _id: 's1', name: 'Alpha Suspenida', status: 'SUSPENDED' }),
    ];

    const sorted = sortCompaniesForPicker(companies);
    assert.deepEqual(sorted.map((c) => c._id), ['d1', 'a1', 'a2', 's1', 's2']);
  });

  it('no muta el arreglo original', () => {
    const companies = [makeCompany({ _id: 'b', name: 'B' }), makeCompany({ _id: 'a', name: 'A' })];
    const sorted = sortCompaniesForPicker(companies);
    assert.deepEqual(sorted.map((c) => c._id), ['a', 'b']);
    assert.deepEqual(companies.map((c) => c._id), ['b', 'a']);
  });

  it('devuelve una lista vacía cuando no hay empresas', () => {
    assert.deepEqual(sortCompaniesForPicker([]), []);
  });
});
