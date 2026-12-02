/* Listing-source field layered onto the captured client. URLs live separately
   from the client's state, just like photos, so an unrelated save keeps them. */
(() => {
  const fetchBefore = window.fetch.bind(window);
  const urls = new Map();
  let loaded = false;
  let knownIds = null;
  let pendingUrl = '';
  let queued = false;

  function validUrl(value) {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) &&
        !url.username &&
        !url.password &&
        value.length <= 2048
        ? url.href
        : '';
    } catch {
      return '';
    }
  }
  async function save(id, url) {
    const response = await fetchBefore('/api/anuncios', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, url }),
    });
    if (!response.ok)
      throw new Error((await response.json().catch(() => ({}))).error || 'No se pudo guardar');
    if (url) urls.set(id, url);
    else urls.delete(id);
    schedule();
  }
  // The analysis client knows the exact property ID returned by its save
  // action. Use that ID instead of inferring it from a later state sync: an
  // update can reuse an existing ID, and the sync may happen after navigation.
  window.PISITO_ATTACH_PENDING_LISTING = (id) => {
    if (!pendingUrl || !/^[A-Za-z0-9_-]{1,100}$/.test(id || '')) return;
    const source = pendingUrl;
    pendingUrl = '';
    save(id, source).catch((error) => {
      if (!pendingUrl) pendingUrl = source;
      console.warn('No se guardó la URL del anuncio:', error);
    });
  };
  window.PISITO_SET_ANALYSIS_SOURCE = (source) => {
    if (source !== 'enlace') pendingUrl = '';
  };
  window.fetch = async (input, options = {}) => {
    const url = typeof input === 'string' ? input : input?.url;
    const path = url ? new URL(url, location.href).pathname : '';
    const method = (options.method || input?.method || 'GET').toUpperCase();
    if (path === '/api/leer-anuncio' && method === 'POST') {
      try {
        pendingUrl = validUrl(JSON.parse(options.body).url);
      } catch {
        /* manual entry */
      }
    }
    let nextIds = null;
    if (path === '/api/datos' && method === 'PUT') {
      try {
        nextIds = JSON.parse(options.body).pisos.map((p) => p.id);
      } catch {
        /* other payload */
      }
    }
    const result = await fetchBefore(input, options);
    if (path === '/api/datos' && method === 'GET' && result.ok) {
      result
        .clone()
        .json()
        .then((state) => {
          knownIds = new Set((state.pisos || []).map((p) => p.id));
        })
        .catch(() => {});
    }
    if (nextIds && result.ok) {
      const added = knownIds && nextIds.filter((id) => !knownIds.has(id));
      knownIds = new Set(nextIds);
      if (pendingUrl && added?.length === 1) {
        const source = pendingUrl;
        pendingUrl = '';
        save(added[0], source).catch((error) =>
          console.warn('No se guardó la URL del anuncio:', error),
        );
      }
    }
    return result;
  };

  function icon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.innerHTML =
      '<path d="M14 4h6v6M20 4l-9 9"/><path d="M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6"/>';
    return svg;
  }
  function renderCards() {
    for (const card of document.querySelectorAll('a[href*="/mis-pisos/piso?id="]')) {
      const id = new URL(card.href).searchParams.get('id');
      const url = urls.get(id);
      const parent = card.parentElement;
      if (!parent) continue;
      let external = [...parent.children].find((child) =>
        child.classList?.contains('pc-listing-link'),
      );
      if (!url) {
        external?.remove();
        continue;
      }
      if (!external) {
        external = document.createElement('a');
        external.className = 'pc-listing-link';
        external.append(icon());
        external.style.cssText =
          'display:inline-flex;align-items:center;gap:5px;margin:8px 12px;color:#315b43;font-weight:700;text-decoration:underline;position:relative;z-index:1';
        external.append(' Ver anuncio');
        parent.append(external);
      }
      external.href = url;
      external.target = '_blank';
      external.rel = 'noopener noreferrer';
      external.setAttribute('aria-label', 'Abrir anuncio original en otra pestaña');
    }
  }
  function renderDetail() {
    if (!loaded) return;
    const id = new URL(location.href).searchParams.get('id');
    const main = document.querySelector('main');
    const old = document.getElementById('pc-listing-source');
    if (!location.pathname.includes('/mis-pisos/piso') || !id || !main) {
      old?.remove();
      return;
    }
    if (old?.dataset.id === id) return;
    old?.remove();
    const section = document.createElement('section');
    section.id = 'pc-listing-source';
    section.dataset.id = id;
    section.style.cssText =
      'margin:18px 0;padding:18px;background:#fff;border:1px solid #e2e5dc;border-radius:12px;color:#23372f';
    section.innerHTML =
      '<label for="pc-listing-input" style="display:block;font-weight:700;margin-bottom:8px">URL del anuncio original</label><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="pc-listing-input" type="url" placeholder="https://…" style="flex:1;min-width:220px;padding:10px;border:1px solid #b9c5b9;border-radius:7px"><button type="button" style="padding:10px 16px;background:#315b43;color:white;border:0;border-radius:7px;cursor:pointer">Guardar URL</button><a id="pc-listing-open" target="_blank" rel="noopener noreferrer" style="display:none;align-items:center;gap:4px;color:#315b43"></a></div><p role="status" style="margin:8px 0 0;font-size:14px"></p>';
    const input = section.querySelector('input');
    const open = section.querySelector('a');
    const status = section.querySelector('[role="status"]');
    open.append(icon(), ' Abrir anuncio');
    const update = () => {
      const url = urls.get(id) || '';
      input.value = url;
      open.href = url;
      open.style.display = url ? 'inline-flex' : 'none';
    };
    update();
    section.querySelector('button').addEventListener('click', async () => {
      const url = input.value.trim() ? validUrl(input.value.trim()) : '';
      if (input.value.trim() && !url) {
        status.textContent = 'Introduce una URL http o https válida.';
        return;
      }
      status.textContent = 'Guardando…';
      try {
        await save(id, url);
        update();
        status.textContent = 'URL guardada.';
      } catch (error) {
        status.textContent = error.message;
      }
    });
    const heading = main.querySelector('h1');
    if (heading)
      (heading.closest('.piso-top') || heading).insertAdjacentElement('afterend', section);
    else main.prepend(section);
  }
  function render() {
    renderCards();
    renderDetail();
  }
  function schedule() {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      render();
    });
  }
  async function load() {
    try {
      const response = await fetchBefore('/api/anuncios');
      if (response.ok) {
        const records = await response.json();
        for (const [id, url] of Object.entries(records)) if (validUrl(url)) urls.set(id, url);
      }
    } catch {
      /* local server may be offline */
    }
    loaded = true;
    schedule();
  }
  function start() {
    new MutationObserver(schedule).observe(document, { childList: true, subtree: true });
    window.addEventListener('popstate', schedule);
    load();
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
