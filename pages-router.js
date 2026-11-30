// Keep client navigation inside a GitHub Pages repository path.
(() => {
  const base = window.PISITO_BASE;
  if (!base || base === "/") return;
  const route = path => {
    if (!path || !path.startsWith("/") || path.startsWith("//") || path.startsWith(base)) return path;
    return base + path.slice(1);
  };
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const href = link.getAttribute("href");
    if (!href?.startsWith("/") || href.startsWith("//") || href.startsWith(base)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(route(href));
  }, true);
  const push = history.pushState.bind(history);
  const replace = history.replaceState.bind(history);
  history.pushState = (state, unused, url) => {
    if (typeof url === "string" && url.startsWith("/") && !url.startsWith(base)) {
      location.assign(route(url));
      return;
    }
    return push(state, unused, url);
  };
  history.replaceState = (state, unused, url) => replace(state, unused, typeof url === "string" ? route(url) : url);
})();
