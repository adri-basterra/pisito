/* Admin-owned property statuses. The catalog is stored in app_statuses, while
   each property keeps only the selected status ID in app_state. */
(() => {
  const builtInNames = new Set([
    'me interesa',
    'visita pedida',
    'visitado',
    'oferta hecha',
    'precio cerrado',
    'descartado',
  ]);
  let statuses = [];
  let loadError = '';
  let dialog = null;

  async function request(method, body, id) {
    const response = await window.fetch(
      `/api/estados${id ? `?id=${encodeURIComponent(id)}` : ''}`,
      {
        method,
        headers: { 'Content-Type': 'application/json' },
        ...(body ? { body: JSON.stringify(body) } : {}),
      },
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
    return result;
  }

  function applyStatuses() {
    window.PISITO_STATUS_ITEMS = statuses.map(({ id, label }) => ({ id, label }));
    window.PISITO_SET_STATUSES?.(window.PISITO_STATUS_ITEMS);
  }

  async function reload() {
    try {
      const result = await request('GET');
      statuses = Array.isArray(result) ? result : [];
      loadError = '';
      applyStatuses();
    } catch (error) {
      loadError = error.message || 'No se pudieron cargar los estados.';
    }
    render();
  }

  function textButton(label, action, disabled = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.disabled = disabled;
    button.addEventListener('click', action);
    return button;
  }

  function setMessage(message, isError = false) {
    if (!dialog) return;
    const status = dialog.querySelector('[data-status-message]');
    status.textContent = message;
    status.classList.toggle('is-error', isError);
  }

  function readProperties() {
    try {
      const rows = JSON.parse(localStorage.getItem('pl_pisos') || '[]');
      return Array.isArray(rows) ? rows : [];
    } catch {
      return [];
    }
  }

  async function savePropertyReassignment(id) {
    const loaded = await window.fetch('/api/datos', { cache: 'no-store' });
    if (!loaded.ok) throw new Error('No se pudieron leer los pisos antes de borrar el estado.');
    const current = await loaded.json();
    const previous = Array.isArray(current.pisos) ? current.pisos : [];
    const count = previous.filter((property) => property.estado === id).length;
    if (!count) return 0;
    const pisos = previous.map((property) =>
      property.estado === id ? { ...property, estado: 'interesa' } : property,
    );
    const state = {
      ...current,
      pisos,
      t: Date.now(),
    };
    const response = await window.fetch('/api/datos', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || 'No se pudieron actualizar los pisos.');
    }
    localStorage.setItem('pl_pisos', JSON.stringify(pisos));
    localStorage.setItem('pl_nube_t', String(state.t));
    window.dispatchEvent(new Event('pl-pisos'));
    return count;
  }

  async function move(index, step) {
    const other = index + step;
    if (other < 0 || other >= statuses.length) return;
    const current = statuses[index];
    const neighbor = statuses[other];
    try {
      await request('PUT', { ...current, sort_order: neighbor.sort_order });
      await request('PUT', { ...neighbor, sort_order: current.sort_order });
      await reload();
      setMessage('Orden guardado.');
    } catch (error) {
      await reload();
      setMessage(error.message, true);
    }
  }

  async function remove(status) {
    const affected = readProperties().filter((property) => property.estado === status.id).length;
    const detail = affected ? ` Los ${affected} pisos que lo usan pasarán a «Me interesa».` : '';
    if (!window.confirm(`¿Borrar «${status.label}»?${detail}`)) return;
    try {
      await savePropertyReassignment(status.id);
      await request('DELETE', null, status.id);
      await reload();
      setMessage('Estado borrado.');
    } catch (error) {
      setMessage(error.message, true);
    }
  }

  function render() {
    if (!dialog) return;
    const list = dialog.querySelector('[data-status-list]');
    list.replaceChildren();
    statuses.forEach((status, index) => {
      const row = document.createElement('li');
      row.className = 'ps-row';
      const name = document.createElement('input');
      name.type = 'text';
      name.maxLength = 40;
      name.value = status.label;
      name.setAttribute('aria-label', `Nombre de ${status.label}`);
      const save = textButton('Guardar', async () => {
        const label = name.value.trim();
        if (!label || label.length > 40)
          return setMessage('Escribe un nombre de 1 a 40 caracteres.', true);
        try {
          await request('PUT', { ...status, label });
          await reload();
          setMessage('Nombre guardado.');
        } catch (error) {
          setMessage(error.message, true);
        }
      });
      row.append(
        name,
        save,
        textButton('↑', () => move(index, -1), index === 0),
        textButton('↓', () => move(index, 1), index === statuses.length - 1),
        textButton('Borrar', () => remove(status)),
      );
      list.append(row);
    });
    if (loadError) setMessage(`No se puede cargar la tabla de estados: ${loadError}`, true);
  }

  function close() {
    dialog?.remove();
    dialog = null;
  }

  window.PISITO_OPEN_STATUS_MANAGER = () => {
    if (dialog) return;
    dialog = document.createElement('div');
    dialog.className = 'ps-overlay';
    dialog.innerHTML =
      '<section class="ps-dialog" role="dialog" aria-modal="true" aria-labelledby="ps-title"><header><h2 id="ps-title">Gestionar estados</h2><button type="button" data-close aria-label="Cerrar">×</button></header><p>Crea estados para organizar tus pisos. Puedes cambiarles el nombre y el orden.</p><form data-new-status><label>Nuevo estado<input name="label" maxlength="40" required placeholder="Por ejemplo, Segunda visita"></label><button type="submit">Añadir estado</button></form><ul data-status-list></ul><p data-status-message role="status"></p></section>';
    document.body.append(dialog);
    dialog.querySelector('[data-close]').addEventListener('click', close);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) close();
    });
    dialog.querySelector('[data-new-status]').addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = event.currentTarget.elements.label;
      const label = input.value.trim();
      const usedNames = new Set([
        ...builtInNames,
        ...statuses.map((status) => status.label.toLowerCase()),
      ]);
      if (!label || label.length > 40 || usedNames.has(label.toLowerCase()))
        return setMessage('Escribe un nombre distinto de 1 a 40 caracteres.', true);
      try {
        await request('POST', {
          id: `custom_${crypto.randomUUID().replace(/-/g, '')}`,
          label,
          sort_order: Math.max(-1, ...statuses.map((status) => status.sort_order)) + 1,
        });
        input.value = '';
        await reload();
        setMessage('Estado añadido.');
      } catch (error) {
        setMessage(error.message, true);
      }
    });
    render();
    dialog.querySelector('input').focus();
  };

  reload();
})();
