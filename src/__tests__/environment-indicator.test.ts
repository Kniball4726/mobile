import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseDataEnvironment } from '../utils/data-environment';

describe('Indicador de entorno de datos', () => {
  it('reconoce Sandbox y Producción', () => {
    assert.equal(parseDataEnvironment('sandbox'), 'sandbox');
    assert.equal(parseDataEnvironment('production'), 'production');
  });

  it('no asigna un entorno por defecto a valores ausentes o inválidos', () => {
    assert.equal(parseDataEnvironment(undefined), 'unconfigured');
    assert.equal(parseDataEnvironment('staging'), 'unconfigured');
  });
});
