// Keep client navigation inside a GitHub Pages repository path.
(() => {
  const base = window.PISITO_BASE;
  if (!base || base === '/') return;
  const route = (path) => {
    if (!path || !path.startsWith('/') || path.startsWith('//') || path.startsWith(base))
      return path;
    return base + path.slice(1);
  };
  // Keep the real href inside the Pages base path. Native browser actions
  // (Cmd/Ctrl+click, middle click, copy link) do not pass through our click handler.
  const normalizeLink = (link) => {
    const href = link.getAttribute('href');
    if (href?.startsWith('/') && !href.startsWith('//') && !href.startsWith(base))
      link.setAttribute('href', route(href));
  };
  const normalizeLinks = (node) => {
    if (node.nodeType !== 1) return;
    if (node.matches?.('a[href]')) normalizeLink(node);
    node.querySelectorAll?.('a[href]').forEach(normalizeLink);
  };
  const observeLinks = () => {
    normalizeLinks(document.documentElement);
    new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === 'attributes') normalizeLink(change.target);
        else change.addedNodes.forEach(normalizeLinks);
      }
    }).observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['href'],
    });
  };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', observeLinks, { once: true });
  else observeLinks();
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest?.('a[href]');
      if (
        !link ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        (link.target && link.target !== '_self')
      )
        return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const destination = new URL(href, location.href);
      if (destination.origin !== location.origin) return;
      if (!destination.pathname.startsWith(base))
        destination.pathname = route(destination.pathname);
      if (destination.href === location.href) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      location.assign(destination.href);
    },
    true,
  );
  const push = history.pushState.bind(history);
  const replace = history.replaceState.bind(history);
  history.pushState = (state, unused, url) => {
    if (typeof url === 'string' && url.startsWith('/') && !url.startsWith(base)) {
      location.assign(route(url));
      return;
    }
    return push(state, unused, url);
  };
  history.replaceState = (state, unused, url) =>
    replace(state, unused, typeof url === 'string' ? route(url) : url);
})();
