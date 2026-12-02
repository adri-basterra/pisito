import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

test('both report save paths pass the saved property ID to the listing URL adapter', () => {
  const report = readFileSync(
    new URL('../_next/static/chunks/app/analizar/page-812ea6e40b542585.js', import.meta.url),
    'utf8',
  );
  assert.equal((report.match(/PISITO_ATTACH_PENDING_LISTING\?\.\(e\)/g) || []).length, 2);
  assert.equal((report.match(/PISITO_SET_ANALYSIS_SOURCE\?\.\(a\)/g) || []).length, 1);
});

test('saving an analyzed URL attaches it to the exact property ID, including an existing one', async () => {
  const saved = [];
  const nativeFetch = async (input, options = {}) => {
    if (input === '/api/anuncios' && options.method === 'PUT') saved.push(JSON.parse(options.body));
    return new Response('{}', { status: 200 });
  };
  const window = { fetch: nativeFetch };
  const document = { readyState: 'loading', addEventListener() {}, querySelectorAll: () => [] };
  const context = vm.createContext({
    window,
    document,
    location: { href: 'https://example.test/analizar/', pathname: '/analizar/' },
    URL,
    Response,
    queueMicrotask,
    console,
  });
  vm.runInContext(readFileSync(new URL('../listing-url.js', import.meta.url), 'utf8'), context);

  await window.fetch('/api/leer-anuncio', {
    method: 'POST',
    body: JSON.stringify({ url: 'https://www.idealista.com/inmueble/113185702/' }),
  });
  window.PISITO_ATTACH_PENDING_LISTING('existing-piso');
  await new Promise((resolve) => setImmediate(resolve));

  assert.deepEqual(saved, [
    { id: 'existing-piso', url: 'https://www.idealista.com/inmueble/113185702/' },
  ]);
  window.PISITO_ATTACH_PENDING_LISTING('another-piso');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(saved.length, 1, 'The same announcement must not attach to another property');
});

test('an invalid next link clears the previous analyzed URL', async () => {
  const saved = [];
  const window = {
    fetch: async (input, options = {}) => {
      if (input === '/api/anuncios' && options.method === 'PUT')
        saved.push(JSON.parse(options.body));
      return new Response('{}', { status: 200 });
    },
  };
  vm.runInNewContext(readFileSync(new URL('../listing-url.js', import.meta.url), 'utf8'), {
    window,
    document: { readyState: 'loading', addEventListener() {}, querySelectorAll: () => [] },
    location: { href: 'https://example.test/analizar/', pathname: '/analizar/' },
    URL,
    Response,
    queueMicrotask,
    console,
  });
  await window.fetch('/api/leer-anuncio', {
    method: 'POST',
    body: JSON.stringify({ url: 'https://www.idealista.com/inmueble/113185702/' }),
  });
  await window.fetch('/api/leer-anuncio', {
    method: 'POST',
    body: JSON.stringify({ url: 'not-an-advertisement' }),
  });
  window.PISITO_ATTACH_PENDING_LISTING('piso-1');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(saved.length, 0);
});

test('switching from a URL analysis to pasted text does not reuse the previous link', async () => {
  const saved = [];
  const window = {
    fetch: async (input, options = {}) => {
      if (input === '/api/anuncios' && options.method === 'PUT')
        saved.push(JSON.parse(options.body));
      return new Response('{}', { status: 200 });
    },
  };
  vm.runInNewContext(readFileSync(new URL('../listing-url.js', import.meta.url), 'utf8'), {
    window,
    document: { readyState: 'loading', addEventListener() {}, querySelectorAll: () => [] },
    location: { href: 'https://example.test/analizar/', pathname: '/analizar/' },
    URL,
    Response,
    queueMicrotask,
    console,
  });
  await window.fetch('/api/leer-anuncio', {
    method: 'POST',
    body: JSON.stringify({ url: 'https://www.idealista.com/inmueble/113185702/' }),
  });
  window.PISITO_SET_ANALYSIS_SOURCE('texto');
  window.PISITO_ATTACH_PENDING_LISTING('piso-1');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(saved.length, 0);
});
