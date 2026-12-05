/**
 * Tiny dual-mode router supporting both History API paths (/simulator)
 * and hash routes (#/simulator) in one Vite build.
 */

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export function normalizeRoute(pathname = window.location.pathname, hash = window.location.hash) {
  if (hash && hash.replace(/^#/, '').startsWith('/simulator')) {
    return '/simulator';
  }
  const stripped = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  if (stripped.startsWith('/simulator')) {
    return '/simulator';
  }
  return '/';
}

export function getRouteUrl(route) {
  const clean = route === '/simulator' ? '/simulator' : '/';
  return `${BASE}${clean}` || '/';
}

export function createRouter(onRouteChange) {
  let current = normalizeRoute();

  const handlePop = () => {
    const next = normalizeRoute();
    if (next !== current) {
      const prev = current;
      current = next;
      onRouteChange(next, prev);
    }
  };

  window.addEventListener('popstate', handlePop);
  window.addEventListener('hashchange', handlePop);

  return {
    getCurrent: () => current,
    navigate(target) {
      const next = target === '/simulator' ? '/simulator' : '/';
      if (next === current) return;
      const prev = current;
      current = next;
      const url = getRouteUrl(next);
      try {
        window.history.pushState({ route: next }, '', url);
      } catch {
        window.location.hash = `#${next}`;
      }
      onRouteChange(next, prev);
    },
    destroy() {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    },
  };
}
