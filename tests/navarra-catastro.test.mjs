import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = readFileSync(
  new URL('../supabase/functions/catastro-navarra/index.ts', import.meta.url),
  'utf8',
);
const { isAdmin, lookup, parseLocation, parseUnit, parseYear } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
);

test('extracts the public Navarra record, including area, use and year', async () => {
  const rc = '310000000001991552SS';
  const pages = [
    `<td class="direccion">cl. doctor san martin, 3 3º C<br>vivienda</td>
     Referencia Catastral Provisional: ${rc}
     <a onclick="return catastro(201,7,918,1,18,'3º')">18</a>`,
    `<tr><td class="bi">${rc}<br/></td><td class="uso">VIVIENDA<br></td>
     <td class="superficie">91,14&nbsp;</td></tr>`,
    `<input type="hidden" name="CODMUN" value="201" />
     <input type="hidden" name="PAR" value="918" />`,
    `<th>Año de construcción</th><td>1971</td>`,
  ];
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url) => {
    requests.push(String(url));
    return new Response(pages.shift(), { status: 200 });
  };
  try {
    const result = await lookup(rc);
    assert.equal(result.m2, 91.14);
    assert.equal(result.anio, 1971);
    assert.equal(result.uso, 'VIVIENDA');
    assert.equal(result.tipoSuperficie, 'principal');
    assert.match(result.direccion, /doctor san martin, 3/i);
    assert.doesNotMatch(result.direccion, /vivienda/i);
    assert.equal(requests.length, 4);
    assert.match(requests[3], /VDEC=4/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('rejects unmatched or ambiguous Navarra results', () => {
  const rc = '310000000001991552SS';
  assert.throws(() => parseLocation('No encontrado', rc), /No consta/);
  assert.throws(
    () => parseLocation(`${rc} catastro(201,7,918,1,18,'3º') catastro(201,7,918,1,19,'4º')`, rc),
    /varias unidades/,
  );
  assert.throws(() => parseUnit(`<td class="bi">${rc}</td>`, rc), /superficie y uso/);
  assert.equal(parseYear('<th>Año de construcción</th><td>1971</td>'), 1971);
});

test('requires the authenticated administrator before reading the official site', async () => {
  const originalFetch = globalThis.fetch;
  const originalDeno = globalThis.Deno;
  const calls = [];
  globalThis.Deno = { env: { get: () => 'https://project.supabase.co' } };
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response('true', { status: 200 });
  };
  try {
    assert.equal(await isAdmin(new Request('https://example.test/')), false);
    assert.equal(calls.length, 0);
    const request = new Request('https://example.test/', {
      headers: { authorization: 'Bearer user-jwt', apikey: 'public-key' },
    });
    assert.equal(await isAdmin(request), true);
    assert.equal(calls[0].url, 'https://project.supabase.co/rest/v1/rpc/is_admin');
    assert.equal(calls[0].options.headers.authorization, 'Bearer user-jwt');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalDeno === undefined) delete globalThis.Deno;
    else globalThis.Deno = originalDeno;
  }
});
