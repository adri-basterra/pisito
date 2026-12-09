import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const chunks = [];
vm.runInNewContext(
  readFileSync(new URL('../_next/static/chunks/9463-69bf752dff6e1617.js', import.meta.url), 'utf8'),
  { self: { webpackChunk_N_E: { push: (chunk) => chunks.push(chunk) } } },
);
const exports = {};
function requireModule(id) {
  if (id === 3174)
    return {
      m: (text) =>
        text
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase(),
      S: () => null,
    };
  if (id === 8131) return { I6: () => ({ obraNueva: false, fase: null }) };
  throw new Error(`Unexpected dependency ${id}`);
}
requireModule.d = (target, fields) => {
  for (const [name, getter] of Object.entries(fields))
    Object.defineProperty(target, name, { get: getter });
};
chunks[0][1][7089]({}, exports, requireModule);
const parse = exports.U;

test('Idealista footer advertising anti-squatter insurance is not an occupied dwelling', () => {
  const listing = `Dúplex en venta en Calle Santos A. Ochandátegui
244.900 € 75 m² 2 hab.
Una vivienda ideal para quienes buscan independencia desde el primer día.
¡Llama ahora y solicita una visita!
Características básicas
75 m² construidos
Otros anuncios similares a este
Servicios de idealista
Contrata tu Seguro Garantía de Inquilino
Seguro Anti Okupas`;
  const result = parse(listing);
  assert.equal(result.ocupado, false);
  assert.equal(result.alquilado, false);
});

test('a current tenant is an alquiler warning, not a sin posesión warning', () => {
  const result = parse(`Dúplex en venta por 242.000 € y 76 m².
Alquilada, con inquilinos.
Actualmente se encuentra alquilada. El contrato de arrendamiento termina en junio de 2028.
Servicios de idealista
Seguro Anti Okupas`);
  assert.equal(result.ocupado, false);
  assert.equal(result.alquilado, true);
});

test('only explicit possession evidence triggers the occupied warning', () => {
  assert.equal(parse('Vivienda ocupada. Venta sin posesión. 200.000 € 80 m²').ocupado, true);
  assert.equal(parse('No se puede visitar esta semana. 200.000 € 80 m²').ocupado, false);
  assert.equal(
    parse('Oportunidad para inversores y rentabilidad. 200.000 € 80 m²').alquilado,
    false,
  );
});

test('garage is inferred only from this listing, with unknown kept distinct', () => {
  assert.equal(parse('Piso 240.000 € 75 m². Plaza de garaje incluida en el precio.').garaje, true);
  assert.equal(parse('Piso 240.000 € 75 m². Sin garaje.').garaje, false);
  assert.equal(parse('Piso 240.000 € 75 m². Garaje opcional.').garaje, null);
  assert.equal(
    parse(
      'Piso 195.000 € 87 m². Existe la posibilidad de una plaza de garaje en el edificio (No incluida en el precio).',
    ).garaje,
    null,
  );
  assert.equal(parse('Piso 240.000 € 75 m². Pregunta por aparcamiento.').garaje, null);
  assert.equal(parse('Piso 240.000 € 75 m². Servicios de idealista Garaje incluido').garaje, null);
});
