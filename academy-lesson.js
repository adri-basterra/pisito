(() => {
  const button = document.getElementById('read-toggle');
  const status = document.getElementById('lesson-status');
  if (!button || !status) return;
  const id = button.dataset.lesson;
  let read = false;
  const message = (value, error = false) => {
    status.textContent = value;
    status.classList.toggle('error', error);
  };
  const show = () => {
    button.textContent = read ? 'Marcar como pendiente' : 'Marcar como leída';
    button.setAttribute('aria-pressed', String(read));
    button.disabled = false;
  };
  const getState = async () => {
    const response = await fetch('/api/datos', { cache: 'no-store' });
    if (!response.ok) throw new Error('No se pudo cargar tu progreso.');
    return response.json();
  };
  getState()
    .then((data) => {
      read = Array.isArray(data.academia?.leidas) && data.academia.leidas.includes(id);
      show();
      message('');
    })
    .catch((error) => message(error.message, true));
  button.addEventListener('click', async () => {
    button.disabled = true;
    message('Guardando…');
    try {
      const data = await getState();
      const completed = new Set(Array.isArray(data.academia?.leidas) ? data.academia.leidas : []);
      if (completed.has(id)) completed.delete(id);
      else completed.add(id);
      const academia = { ...(data.academia || {}), leidas: [...completed] };
      const t = Date.now();
      const response = await fetch('/api/datos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, academia, t }),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'No se pudo guardar tu progreso.');
      }
      localStorage.setItem('pl_academia', JSON.stringify(academia));
      localStorage.setItem('pl_nube_t', String(t));
      read = completed.has(id);
      show();
      message('Progreso guardado.');
    } catch (error) {
      button.disabled = false;
      message(error.message, true);
    }
  });
})();
