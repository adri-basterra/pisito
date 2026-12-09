import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

test('card links keep the Pages base path for native new-tab and copy-link actions', () => {
  const links = [];
  let onReady;
  let onMutation;
  const makeLink = (href) => ({
    nodeType: 1,
    value: href,
    matches: (selector) => selector === 'a[href]',
    querySelectorAll: () => [],
    getAttribute(name) {
      return name === 'href' ? this.value : null;
    },
    setAttribute(name, value) {
      if (name === 'href') this.value = value;
    },
  });
  const root = {
    nodeType: 1,
    matches: () => false,
    querySelectorAll: () => links,
  };
  const document = {
    readyState: 'loading',
    documentElement: root,
    addEventListener(event, callback) {
      if (event === 'DOMContentLoaded') onReady = callback;
    },
  };
  const base = '/pisito/';
  vm.runInNewContext(readFileSync(new URL('../pages-router.js', import.meta.url), 'utf8'), {
    window: { PISITO_BASE: base },
    document,
    MutationObserver: class {
      constructor(callback) {
        onMutation = callback;
      }
      observe() {}
    },
    history: {
      pushState() {},
      replaceState() {},
    },
    location: { href: 'https://example.github.io/pisito/mis-pisos/' },
  });

  const existing = makeLink('/mis-pisos/piso?id=uno');
  links.push(existing);
  onReady();
  assert.equal(existing.value, '/pisito/mis-pisos/piso?id=uno');

  const added = makeLink('/mis-pisos/piso?id=dos');
  onMutation([{ type: 'childList', addedNodes: [added] }]);
  assert.equal(added.value, '/pisito/mis-pisos/piso?id=dos');
  onMutation([{ type: 'attributes', target: added }]);
  assert.equal(added.value, '/pisito/mis-pisos/piso?id=dos');
});
