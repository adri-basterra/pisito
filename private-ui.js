/* Keep the private workspace focused on the tools used by its owner. */
(() => {
  const hiddenRoutes = /^\/(?:academia|precios|blog|legal|herramientas|asesor-compra-vivienda|pisos-baratos|comprar-piso|itp|esta-caro-el-piso|cuanto-ofrecer-por-un-piso|analizar-anuncio-idealista|perfil\/suscripcion)(?:\/|$)/;
  const salesText = /^(?:entrar|registrarse|suscribirse|ver planes|cambiar plan|probar gratis|comprar acceso)$/i;
  let queued = false;
  function clean() {
    queued = false;
    if (document.getElementById("pc-cloud-login")) return;
    for (const footer of document.querySelectorAll("footer")) footer.style.display = "none";
    const base = window.PISITO_BASE || "/";
    for (const link of document.querySelectorAll("a[href]")) {
      let path;
      try { path = new URL(link.href).pathname; } catch { continue; }
      if (path.startsWith(base)) path = "/" + path.slice(base.length);
      if (hiddenRoutes.test(path) || salesText.test(link.textContent.trim())) link.style.display = "none";
    }
    for (const button of document.querySelectorAll("button")) {
      if (salesText.test(button.textContent.trim())) button.style.display = "none";
    }
    for (const paragraph of document.querySelectorAll("p")) {
      if (/¿aún no tienes plan\?/i.test(paragraph.textContent)) paragraph.style.display = "none";
    }
  }
  function schedule() {
    if (queued) return;
    queued = true;
    queueMicrotask(clean);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
    new MutationObserver(schedule).observe(document, { childList: true, subtree: true });
    schedule();
  }, { once: true });
  else {
    new MutationObserver(schedule).observe(document, { childList: true, subtree: true });
    schedule();
  }
})();
