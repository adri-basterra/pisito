/* Optional Supabase adapter for the captured client. With blank config the 4173
   local server keeps handling the APIs. The login form is enabled only when a
   project URL and publishable key are configured. */
(() => {
  const config = window.PISITO_CLOUD || {};
  if (!config.url || !config.publishableKey) {
    if (window.PISITO_BASE) {
      document.documentElement.style.visibility = 'hidden';
      const showSetup = () => {
        const notice = document.createElement('div');
        notice.style.cssText =
          'visibility:visible;position:fixed;z-index:2147483647;inset:0;display:grid;place-items:center;background:#f6f4ef;color:#23372f;font:18px system-ui;padding:24px;text-align:center';
        notice.textContent = 'Acceso no configurado.';
        document.body.appendChild(notice);
      };
      if (document.readyState === 'loading')
        document.addEventListener('DOMContentLoaded', showSetup, { once: true });
      else showSetup();
    }
    return;
  }
  const api = config.url.replace(/\/$/, '');
  const nativeFetch = window.fetch.bind(window);
  const storageKey = 'pc_cloud_session';
  const empty = { ruta: null, academia: null, pisos: [], t: 0 };
  let lastReadUpdatedAt = null;
  let hasReadState = false;
  let syncConflict = false;
  let conflictNotice = null;
  function showSyncError(message) {
    let notice = document.getElementById('pisito-sync-error');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'pisito-sync-error';
      notice.style.cssText =
        'position:fixed;z-index:2147483646;right:16px;bottom:16px;max-width:380px;padding:16px;background:#fff;border:2px solid #a34a24;border-radius:10px;box-shadow:0 6px 24px #0003;font:14px system-ui;color:#17231c';
      document.body.appendChild(notice);
    }
    notice.textContent = message;
  }
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem(storageKey) || 'null');
  } catch {
    /* new session */
  }
  let allowLogin;
  const authenticated = new Promise((resolve) => {
    allowLogin = resolve;
  });
  document.documentElement.style.visibility = 'hidden';
  document.title = 'Acceso';
  const titleGuard = new MutationObserver(() => {
    if (document.title !== 'Acceso') document.title = 'Acceso';
  });
  titleGuard.observe(document, { childList: true, characterData: true, subtree: true });

  function response(value, status = 200) {
    return new Response(JSON.stringify(value), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  function finishLogin() {
    titleGuard.disconnect();
    document.title = 'Pisito';
    allowLogin();
    if (window.PISITO_LANDING) location.replace(`${window.PISITO_BASE || '/'}mis-pisos/`);
  }
  async function call(path, options = {}, token = session?.access_token) {
    const headers = {
      apikey: config.publishableKey,
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const result = await nativeFetch(api + path, { ...options, headers });
    const value = await result.json().catch(() => null);
    if (!result.ok) {
      const reason =
        value?.error_code === 'invalid_credentials'
          ? 'Email o contraseña incorrectos.'
          : value?.error_code === 'email_not_confirmed'
            ? 'Confirma tu email antes de entrar.'
            : value?.error_description ||
              value?.message ||
              value?.msg ||
              value?.error ||
              `HTTP ${result.status}`;
      throw new Error(reason);
    }
    return value;
  }
  async function verify() {
    if (!session?.refresh_token) return false;
    if (!session.expires_at || Date.now() / 1000 > session.expires_at - 60) {
      session = await call(
        '/auth/v1/token?grant_type=refresh_token',
        {
          method: 'POST',
          body: JSON.stringify({ refresh_token: session.refresh_token }),
        },
        null,
      );
      session.expires_at = Math.floor(Date.now() / 1000) + session.expires_in;
      localStorage.setItem(storageKey, JSON.stringify(session));
    }
    const admin = await call('/rest/v1/rpc/is_admin', { method: 'POST', body: '{}' });
    return admin === true;
  }
  function showLogin(message = '') {
    const overlay = document.createElement('div');
    overlay.id = 'pc-cloud-login';
    overlay.style.cssText =
      'visibility:visible;position:fixed;z-index:2147483647;inset:0;display:grid;place-items:center;background:#f6f4ef;color:#23372f;font:16px system-ui,sans-serif;padding:20px';
    overlay.innerHTML = `<form style="width:min(400px,100%);background:white;padding:32px;border:1px solid #e4e4db;border-radius:14px;box-shadow:0 12px 36px #23372f18"><h1 style="font-size:28px;margin:0 0 12px">Acceso</h1><p style="line-height:1.5">Introduce tus credenciales.</p><p id="pc-login-error" role="alert" style="color:#a12c20">${message}</p><label style="display:block;margin:16px 0">Email<input name="email" type="email" required autocomplete="username" style="display:block;width:100%;padding:11px;margin-top:6px;border:1px solid #ccc;border-radius:7px"></label><label style="display:block;margin:16px 0">Contraseña<input name="password" type="password" required autocomplete="current-password" style="display:block;width:100%;padding:11px;margin-top:6px;border:1px solid #ccc;border-radius:7px"></label><button style="width:100%;padding:12px;border:0;border-radius:7px;background:#315b43;color:white;font-weight:700;cursor:pointer">Entrar</button></form>`;
    document.body.appendChild(overlay);
    // Next may replace the prerendered body during hydration. Keep the access
    // gate attached until the user has authenticated.
    const observer = new MutationObserver(() => {
      if (!document.body.contains(overlay)) document.body.appendChild(overlay);
      document.documentElement.style.visibility = 'hidden';
    });
    observer.observe(document, { childList: true, subtree: true });
    overlay.querySelector('form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const button = form.querySelector('button');
      button.disabled = true;
      try {
        session = await call(
          '/auth/v1/token?grant_type=password',
          {
            method: 'POST',
            body: JSON.stringify({
              email: form.elements.email.value,
              password: form.elements.password.value,
            }),
          },
          null,
        );
        session.expires_at = Math.floor(Date.now() / 1000) + session.expires_in;
        localStorage.setItem(storageKey, JSON.stringify(session));
        if (!(await verify())) throw new Error('Esta cuenta no tiene acceso de administrador.');
        observer.disconnect();
        overlay.remove();
        document.documentElement.style.visibility = '';
        finishLogin();
      } catch (error) {
        localStorage.removeItem(storageKey);
        session = null;
        form.querySelector('#pc-login-error').textContent = error.message;
        button.disabled = false;
      }
    });
  }
  async function boot() {
    try {
      if (await verify()) {
        document.documentElement.style.visibility = '';
        finishLogin();
        return;
      }
    } catch {
      /* credentials expired */
    }
    session = null;
    localStorage.removeItem(storageKey);
    if (window.PISITO_BASE && !window.PISITO_LANDING) {
      location.replace(window.PISITO_BASE);
      return;
    }
    if (document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', () => showLogin(), { once: true });
    else showLogin();
  }
  boot();

  // The captured client writes to localStorage first and normally syncs after
  // a debounce. Deleting a property navigates immediately, so that timer can
  // be cancelled by the page unload. Flush the current state before leaving.
  window.PISITO_FLUSH_DELETION = async (id) => {
    const read = (key) => {
      try {
        return JSON.parse(localStorage.getItem(key) || 'null');
      } catch {
        return null;
      }
    };
    const pisos = read('pl_pisos');
    const data = {
      ruta: read('pl_ruta'),
      academia: read('pl_academia'),
      pisos: Array.isArray(pisos) ? pisos : [],
      t: Number(localStorage.getItem('pl_nube_t')) || Date.now(),
    };
    if (data.pisos.some((piso) => piso.id === id))
      throw new Error('El piso sigue en la lista local.');
    const saved = await window.fetch('/api/datos', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!saved.ok) {
      const result = await saved.json().catch(() => ({}));
      throw new Error(result.error || `HTTP ${saved.status}`);
    }
    if (id && /^[A-Za-z0-9_-]{1,100}$/.test(id)) {
      const filter = `owner_id=eq.${session.user.id}&property_id=eq.${encodeURIComponent(id)}`;
      await Promise.allSettled([
        call(`/rest/v1/app_photos?${filter}`, { method: 'DELETE' }),
        call(`/rest/v1/app_listing_urls?${filter}`, { method: 'DELETE' }),
      ]);
    }
  };

  window.fetch = async (input, options = {}) => {
    const url = typeof input === 'string' ? input : input?.url;
    if (!url) return nativeFetch(input, options);
    const parsed = new URL(url, location.href);
    if (parsed.origin !== location.origin || !parsed.pathname.startsWith('/api/'))
      return nativeFetch(input, options);
    await authenticated;
    const method = (options.method || input?.method || 'GET').toUpperCase();
    try {
      if (parsed.pathname === '/api/acceso')
        return response({
          entrado: true,
          activo: true,
          plan: 'mensual',
          email: session?.user?.email,
        });
      if (parsed.pathname === '/api/anuncios') {
        if (method === 'GET') {
          const rows = await call(
            `/rest/v1/app_listing_urls?owner_id=eq.${session.user.id}&select=property_id,url`,
          );
          return response(Object.fromEntries(rows.map((row) => [row.property_id, row.url])));
        }
        if (method === 'PUT') {
          const value = JSON.parse(options.body || '{}');
          if (!/^[A-Za-z0-9_-]{1,100}$/.test(value.id || ''))
            return response({ error: 'ID inválido' }, 400);
          let url = '';
          if (value.url) {
            const parsedUrl = new URL(value.url);
            if (
              !['http:', 'https:'].includes(parsedUrl.protocol) ||
              parsedUrl.username ||
              parsedUrl.password ||
              value.url.length > 2048
            )
              return response({ error: 'URL inválida' }, 400);
            url = parsedUrl.href;
          }
          if (url)
            await call('/rest/v1/app_listing_urls?on_conflict=owner_id,property_id', {
              method: 'POST',
              headers: { Prefer: 'resolution=merge-duplicates' },
              body: JSON.stringify({
                owner_id: session.user.id,
                property_id: value.id,
                url,
                updated_at: new Date().toISOString(),
              }),
            });
          else
            await call(
              `/rest/v1/app_listing_urls?owner_id=eq.${session.user.id}&property_id=eq.${encodeURIComponent(value.id)}`,
              { method: 'DELETE' },
            );
          return response({ ok: true });
        }
      }
      if (parsed.pathname === '/api/estados') {
        const validId = (id) => /^custom_[a-f0-9]{32}$/.test(id || '');
        if (method === 'GET') {
          const rows = await call(
            `/rest/v1/app_statuses?owner_id=eq.${session.user.id}&select=id,label,sort_order&order=sort_order.asc`,
          );
          return response(rows);
        }
        const value = JSON.parse(options.body || '{}');
        const id = method === 'DELETE' ? parsed.searchParams.get('id') : value.id;
        if (!validId(id)) return response({ error: 'ID de estado inválido.' }, 400);
        const rowPath = `/rest/v1/app_statuses?owner_id=eq.${session.user.id}&id=eq.${id}`;
        if (method === 'DELETE') {
          await call(rowPath, { method: 'DELETE' });
          return response({ ok: true });
        }
        const label = String(value.label || '').trim();
        const order = Number(value.sort_order);
        if (!label || label.length > 40 || !Number.isInteger(order) || order < 0 || order > 10000)
          return response({ error: 'Nombre u orden de estado inválidos.' }, 400);
        if (method === 'POST' || method === 'PUT') {
          await call(method === 'POST' ? '/rest/v1/app_statuses' : rowPath, {
            method: method === 'POST' ? 'POST' : 'PATCH',
            body: JSON.stringify({
              ...(method === 'POST' ? { owner_id: session.user.id, id } : {}),
              label,
              sort_order: order,
              updated_at: new Date().toISOString(),
            }),
          });
          return response({ ok: true });
        }
      }
      if (parsed.pathname === '/api/datos') {
        if (method === 'GET') {
          const rows = await call(
            `/rest/v1/app_state?owner_id=eq.${session.user.id}&select=data,updated_at`,
          );
          const data = rows[0]?.data || empty;
          lastReadUpdatedAt = rows[0]?.updated_at || null;
          hasReadState = true;
          const photos = await call(
            `/rest/v1/app_photos?owner_id=eq.${session.user.id}&select=property_id,data_url,updated_at`,
          );
          const byId = new Map(photos.map((photo) => [photo.property_id, photo.data_url]));
          let localProperties = [];
          try {
            localProperties = JSON.parse(localStorage.getItem('pl_pisos') || '[]');
          } catch {
            /* Ignore a corrupt local cache. */
          }
          const localCount = Array.isArray(localProperties) ? localProperties.length : 0;
          const remoteCount = Array.isArray(data.pisos) ? data.pisos.length : 0;
          syncConflict = localCount > remoteCount;
          if (syncConflict && !Number(localStorage.getItem('pl_nube_t')))
            localStorage.setItem('pl_nube_t', String(Date.now()));
          if (syncConflict && !conflictNotice) {
            conflictNotice = document.createElement('div');
            conflictNotice.style.cssText =
              'position:fixed;z-index:2147483646;right:16px;bottom:16px;max-width:380px;padding:16px;background:#fff;border:2px solid #a34a24;border-radius:10px;box-shadow:0 6px 24px #0003;font:14px system-ui;color:#17231c';
            conflictNotice.innerHTML = `<strong>Hay más pisos en este navegador</strong><p>Aquí hay ${localCount} y en la nube ${remoteCount}. Se ha detenido la sincronización para conservar ambas copias.</p><button type="button" style="padding:9px 12px;border:0;border-radius:6px;background:#07553e;color:white;cursor:pointer">Recuperar copia local en la nube</button>`;
            conflictNotice.querySelector('button').addEventListener('click', async (event) => {
              event.target.disabled = true;
              try {
                const pisos = JSON.parse(localStorage.getItem('pl_pisos') || '[]');
                if (!Array.isArray(pisos) || pisos.length <= remoteCount)
                  throw new Error('La copia local ya no tiene más pisos.');
                const result = await window.fetch('/api/datos', {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json', 'X-Pisito-Recover': 'true' },
                  body: JSON.stringify({
                    ruta: JSON.parse(localStorage.getItem('pl_ruta') || 'null'),
                    academia: JSON.parse(localStorage.getItem('pl_academia') || 'null'),
                    pisos,
                    t: Date.now(),
                  }),
                });
                if (!result.ok)
                  throw new Error((await result.json()).error || 'No se pudo recuperar.');
                conflictNotice.remove();
                conflictNotice = null;
                syncConflict = false;
                location.reload();
              } catch (error) {
                event.target.disabled = false;
                conflictNotice.querySelector('p').textContent = error.message;
              }
            });
            document.body.appendChild(conflictNotice);
          }
          if (!syncConflict && conflictNotice) {
            conflictNotice.remove();
            conflictNotice = null;
          }
          return response({
            ...data,
            // Supabase is authoritative on a normal load. A larger local copy
            // is held for explicit recovery instead of being silently erased.
            t: syncConflict
              ? Number(localStorage.getItem('pl_nube_t')) || Date.now()
              : Math.max(Number(data.t) || 0, Number(localStorage.getItem('pl_nube_t')) || 0) + 1,
            pisos: (data.pisos || []).map((p) =>
              byId.has(p.id) ? { ...p, piso: { ...p.piso, foto: byId.get(p.id) } } : p,
            ),
          });
        }
        if (method === 'PUT') {
          const data = JSON.parse(options.body || '{}');
          if (!Array.isArray(data.pisos)) return response({ error: 'Datos inválidos' }, 400);
          const recovering = options.headers?.['X-Pisito-Recover'] === 'true';
          if (!hasReadState || (syncConflict && !recovering))
            return response({ error: 'Sincronización pendiente. Recarga antes de guardar.' }, 409);
          const current = await call(
            `/rest/v1/app_state?owner_id=eq.${session.user.id}&select=updated_at`,
          );
          if ((current[0]?.updated_at || null) !== lastReadUpdatedAt) {
            showSyncError('La nube cambió en otra pestaña. Recarga antes de guardar más cambios.');
            return response(
              { error: 'La nube cambió en otra pestaña. Recarga antes de guardar.' },
              409,
            );
          }
          const photos = data.pisos
            .filter(
              (p) =>
                p.id &&
                /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.piso?.foto || '') &&
                p.piso.foto.length <= 1_000_000,
            )
            .map((p) => ({
              owner_id: session.user.id,
              property_id: p.id,
              data_url: p.piso.foto,
              updated_at: new Date().toISOString(),
            }));
          if (photos.length)
            await call('/rest/v1/app_photos?on_conflict=owner_id,property_id', {
              method: 'POST',
              headers: { Prefer: 'resolution=merge-duplicates' },
              body: JSON.stringify(photos),
            });
          const savedPhotoIds = new Set(photos.map((photo) => photo.property_id));
          const withoutPhotos = {
            ...data,
            pisos: data.pisos.map((p) =>
              savedPhotoIds.has(p.id) ? { ...p, piso: { ...p.piso, foto: null } } : p,
            ),
          };
          await call('/rest/v1/app_state?on_conflict=owner_id', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates' },
            body: JSON.stringify({
              owner_id: session.user.id,
              data: withoutPhotos,
              updated_at: new Date().toISOString(),
            }),
          });
          const saved = await call(
            `/rest/v1/app_state?owner_id=eq.${session.user.id}&select=updated_at`,
          );
          lastReadUpdatedAt = saved[0]?.updated_at || null;
          return response({ ok: true });
        }
      }
      if (parsed.pathname === '/api/leer-anuncio' && method === 'POST') {
        return response(
          await call('/functions/v1/read-listing', { method: 'POST', body: options.body }),
        );
      }
      if (parsed.pathname === '/api/catastro') {
        const rc = parsed.searchParams
          .get('rc')
          ?.toUpperCase()
          .replace(/[\s.-]/g, '');
        const functionName = /^31\d{16}[A-Z]{2}$/.test(rc || '') ? 'catastro-navarra' : 'catastro';
        const result = await call(`/functions/v1/${functionName}`, {
          method: 'POST',
          body: JSON.stringify({ rc }),
        });
        return response(result);
      }
      return response({ error: 'Esta función no está disponible en el despliegue estático.' }, 503);
    } catch (error) {
      return response({ error: error.message || 'Error de conexión' }, 503);
    }
  };
})();
