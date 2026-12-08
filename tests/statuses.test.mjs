import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

test('custom statuses have independent create, edit, order, and delete persistence', async () => {
  const rows = new Map();
  const owner = 'admin-id';
  const nativeFetch = async (input, options = {}) => {
    const url = new URL(input);
    const body = options.body ? JSON.parse(options.body) : null;
    let result = {};
    if (url.pathname.endsWith('/rpc/is_admin')) result = true;
    else if (url.pathname.endsWith('/app_statuses')) {
      const id = url.searchParams.get('id')?.replace('eq.', '');
      if (options.method === 'POST') rows.set(body.id, body);
      else if (options.method === 'PATCH') rows.set(id, { ...rows.get(id), ...body });
      else if (options.method === 'DELETE') rows.delete(id);
      else result = [...rows.values()].sort((a, b) => a.sort_order - b.sort_order);
    } else throw new Error(`Unexpected API call: ${url.pathname}`);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  const session = {
    access_token: 'access',
    refresh_token: 'refresh',
    expires_at: Date.now() / 1000 + 3600,
    user: { id: owner, email: 'admin@example.test' },
  };
  const stored = new Map([['pc_cloud_session', JSON.stringify(session)]]);
  const window = {
    PISITO_CLOUD: { url: 'https://example.supabase.co', publishableKey: 'public' },
    fetch: nativeFetch,
  };
  class MutationObserver {
    observe() {}
    disconnect() {}
  }
  vm.runInNewContext(readFileSync(new URL('../cloud-adapter.js', import.meta.url), 'utf8'), {
    window,
    localStorage: {
      getItem: (key) => stored.get(key) ?? null,
      setItem: (key, value) => stored.set(key, value),
      removeItem: (key) => stored.delete(key),
    },
    document: { documentElement: { style: {} }, title: 'Acceso' },
    MutationObserver,
    location: { href: 'https://example.github.io/pisito/', origin: 'https://example.github.io' },
    URL,
    Response,
    Date,
    console,
  });
  await new Promise((resolve) => setImmediate(resolve));

  const id = `custom_${'a'.repeat(32)}`;
  let response = await window.fetch('/api/estados', {
    method: 'POST',
    body: JSON.stringify({ id, label: 'Segunda visita', sort_order: 0 }),
  });
  assert.equal(response.status, 200);
  assert.equal((await (await window.fetch('/api/estados')).json())[0].label, 'Segunda visita');
  response = await window.fetch('/api/estados', {
    method: 'PUT',
    body: JSON.stringify({ id, label: 'Negociando', sort_order: 3 }),
  });
  assert.equal(response.status, 200);
  assert.equal((await (await window.fetch('/api/estados')).json())[0].sort_order, 3);
  response = await window.fetch(`/api/estados?id=${id}`, { method: 'DELETE' });
  assert.equal(response.status, 200);
  assert.deepEqual(await (await window.fetch('/api/estados')).json(), []);
});

test('the Navarra reference supplied by the user matches the accepted format', () => {
  const reference = '310000000001991552SS';
  assert.match(reference, /^31\d{16}[A-Z]{2}$/);
  const bundle = readFileSync(
    new URL('../_next/static/chunks/9339-2a43685a437e567e.js', import.meta.url),
    'utf8',
  );
  assert.match(bundle, /\^31\\d\{16\}\[A-Z\]\{2\}\$/);
  assert.match(bundle, /Catastro de Navarra/);
});
