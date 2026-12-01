(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7177],
  {
    63: (e, a, t) => {
      'use strict';
      var n = t(7260);
      (t.o(n, 'useParams') &&
        t.d(a, {
          useParams: function () {
            return n.useParams;
          },
        }),
        t.o(n, 'usePathname') &&
          t.d(a, {
            usePathname: function () {
              return function () {
                let e = n.usePathname();
                return e === '/pisito' ? '/' : e?.startsWith('/pisito/') ? e.slice(7) || '/' : e;
              };
            },
          }),
        t.o(n, 'useRouter') &&
          t.d(a, {
            useRouter: function () {
              return n.useRouter;
            },
          }),
        t.o(n, 'useSearchParams') &&
          t.d(a, {
            useSearchParams: function () {
              return n.useSearchParams;
            },
          }));
    },
    258: (e, a, t) => {
      'use strict';
      let n;
      t.d(a, { _G: () => c, D: () => l, HH: () => g });
      let r = 'pl_ruta',
        s = 'pl_pisos',
        i = 'pl_academia',
        o = 'pl_nube_t',
        l = 'pl-ruta',
        c = 'pl-academia',
        d = 'pl-pisos',
        u = !1,
        m = !1;
      function p(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function Q(e, a) {
        try {
          null === a ? localStorage.removeItem(e) : localStorage.setItem(e, a);
        } catch {}
      }
      let h = (e) => {
        try {
          return JSON.parse(p(e) ?? 'null');
        } catch {
          return null;
        }
      };
      function f() {
        let e = h(r),
          a = h(s),
          t = h(i),
          n = !e && !t && !(Array.isArray(a) && a.length),
          l = Number(p(o)) || null;
        return { ruta: e, academia: t, pisos: Array.isArray(a) ? a : [], vacio: n, t: l };
      }
      async function v() {
        let e = f(),
          a = e.t ?? Date.now();
        (Q(o, String(a)),
          await fetch('/api/datos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ruta: e.ruta, pisos: e.pisos, academia: e.academia, t: a }),
          }).catch(() => null));
      }
      function b() {
        u && !m && (Q(o, String(Date.now())), clearTimeout(n), (n = setTimeout(v, 1200)));
      }
      async function g() {
        if (!u) {
          ((u = !0),
            window.addEventListener(d, b),
            window.addEventListener(l, b),
            window.addEventListener(c, b));
          try {
            var e, a;
            let t = await fetch('/api/datos', { cache: 'no-store' });
            if (!t.ok) return;
            let n = await t.json(),
              u = f(),
              p = !n.ruta && !n.academia && !(Array.isArray(n.pisos) && n.pisos.length),
              h =
                ((e = { t: u.t, vacio: u.vacio }),
                (a = { t: n.t, vacio: p }).vacio && e.vacio
                  ? 'nada'
                  : a.vacio
                    ? 'subir'
                    : e.vacio || null === e.t
                      ? 'bajar'
                      : null === a.t
                        ? 'subir'
                        : a.t > e.t
                          ? 'bajar'
                          : e.t > a.t
                            ? 'subir'
                            : 'nada');
            ('subir' === h && (await v()),
              'bajar' === h &&
                ((m = !0),
                Q(r, n.ruta ? JSON.stringify(n.ruta) : null),
                Q(s, JSON.stringify(Array.isArray(n.pisos) ? n.pisos : [])),
                Q(i, n.academia ? JSON.stringify(n.academia) : null),
                Q(o, String(n.t ?? Date.now())),
                window.dispatchEvent(new Event(d)),
                window.dispatchEvent(new Event(l)),
                window.dispatchEvent(new Event(c)),
                (m = !1)));
          } catch {}
        }
      }
    },
    311: (e, a, t) => {
      (Promise.resolve().then(t.bind(t, 8207)),
        Promise.resolve().then(t.bind(t, 5673)),
        Promise.resolve().then(t.bind(t, 8157)),
        Promise.resolve().then(t.bind(t, 1306)),
        Promise.resolve().then(t.bind(t, 7771)),
        Promise.resolve().then(t.t.bind(t, 2619, 23)),
        Promise.resolve().then(t.t.bind(t, 1331, 23)),
        Promise.resolve().then(t.t.bind(t, 4509, 23)),
        Promise.resolve().then(t.t.bind(t, 8325, 23)),
        Promise.resolve().then(t.t.bind(t, 6488, 23)),
        Promise.resolve().then(t.t.bind(t, 9895, 23)),
        Promise.resolve().then(t.t.bind(t, 8025, 23)),
        Promise.resolve().then(t.t.bind(t, 6844, 23)),
        Promise.resolve().then(t.t.bind(t, 528, 23)),
        Promise.resolve().then(t.t.bind(t, 4462, 23)),
        Promise.resolve().then(t.t.bind(t, 3574, 23)));
    },
    528: () => {},
    1306: (e, a, t) => {
      'use strict';
      t.d(a, { OcultarEnApp: () => i });
      var n = t(5155),
        r = t(63),
        s = t(4772);
      function i({ children: e }) {
        return (0, s.Y)((0, r.usePathname)()) ? null : (0, n.jsx)(n.Fragment, { children: e });
      }
    },
    1331: (e) => {
      e.exports = {
        style: { fontFamily: "'Inter', 'Inter Fallback'", fontStyle: 'normal' },
        className: '__className_d8ebd1',
        variable: '__variable_d8ebd1',
      };
    },
    3574: () => {},
    3956: (e, a, t) => {
      'use strict';
      t.d(a, { NB: () => c, no: () => l, oW: () => s, vR: () => i, vx: () => r, zv: () => o });
      var n = t(4225);
      let r = {
        confirmadas: !0,
        dias: 7,
        sello: `7 d\xedas de devoluci\xf3n \xb7 sin preguntas`,
        promesa: `Pru\xe9balo: si no te convence en 7 d\xedas, te devolvemos el dinero.`,
        mensual: `Si no te convence en 7 d\xedas, te devolvemos el 100 %. Despu\xe9s, cancela cuando quieras.`,
        pase: `Si no te convence en 7 d\xedas, te devolvemos el 100 %, sin preguntas.`,
        diasDevolucionPase: 7,
      };
      (n.sd.pase.eur, n.sd.mensual.eur);
      let s = {
          activo: !0,
          codigo: 'PISITO50',
          pct: 50,
          promoId: 'promo_1UZ7MG4DPXhA6vxWCQlcZV79',
        },
        i = (e) => (s.activo ? Math.round(e * (100 - s.pct)) / 100 : e),
        o = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        l = o(i(n.sd.mensual.eur)),
        c = s.activo ? `Desbloquear \xb7 −${s.pct} %: desde ${l}` : `Desbloquear \xb7 desde ${l}`;
      (n.sd.mensual.nombre,
        n.sd.mensual.eur,
        n.sd.mensual.etiqueta,
        n.sd.pase.nombre,
        n.sd.pase.eur,
        n.sd.pase.dias,
        n.sd.pase.eur,
        n.sd.pase.eur,
        n.sd.pase.dias,
        n.sd.pase.porMes,
        n.Gm.eur,
        n.sd.mensual.eur);
    },
    4225: (e, a, t) => {
      'use strict';
      t.d(a, {
        A7: () => c,
        B$: () => m,
        EP: () => d,
        Gm: () => l,
        IX: () => f,
        OF: () => u,
        cu: () => h,
        sd: () => n,
        zE: () => p,
      });
      let n = {
          mensual: { eur: 19, etiqueta: '19 €/mes', nombre: 'Mensual' },
          pase: {
            eur: 45,
            etiqueta: '45 € cada 90 d\xedas',
            nombre: 'Cada 90 d\xedas',
            dias: 90,
            porMes: 15,
          },
        },
        r = 'pl_plan',
        s = 'pl_analisis_usados';
      function i(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function o(e, a) {
        try {
          localStorage.setItem(e, a);
        } catch {}
      }
      let l = {
        eur: 3 * n.mensual.eur - n.pase.eur,
        pct: Math.round((1 - n.pase.eur / (3 * n.mensual.eur)) * 100),
      };
      function c() {
        return 'mensual';
      }
      function d(e) {
        o(r, e);
      }
      function u() {
        try {
          localStorage.removeItem(r);
        } catch {}
      }
      let m = 'pl-acceso';
      async function p() {
        try {
          let e = await fetch('/api/acceso', { cache: 'no-store' });
          if (!e.ok) return null;
          let a = await e.json();
          return (
            a.entrado && (a.activo && a.plan ? d(a.plan) : u(), window.dispatchEvent(new Event(m))),
            a
          );
        } catch {
          return null;
        }
      }
      function Q() {
        return Number(i(s) ?? '0') || 0;
      }
      function h() {
        o(s, String(Q() + 1));
      }
      function f() {
        return !0;
      }
    },
    4462: () => {},
    4509: (e) => {
      e.exports = {
        style: {
          fontFamily: "'Schibsted Grotesk', 'Schibsted Grotesk Fallback'",
          fontStyle: 'normal',
        },
        className: '__className_a209cb',
        variable: '__variable_a209cb',
      };
    },
    4772: (e, a, t) => {
      'use strict';
      t.d(a, { Y: () => r });
      let n = [
        '/app',
        '/zonas',
        '/mi-compra',
        '/analizar',
        '/mis-pisos',
        '/comparar',
        '/presupuesto',
        '/academia',
        '/perfil',
        '/cuenta',
        '/academia/senales-de-chollo',
      ];
      function r(e) {
        return !!e && n.some((a) => e === a || e.startsWith(`${a}/`));
      }
    },
    5673: (e, a, t) => {
      'use strict';
      t.d(a, { Estadisticas: () => g });
      var n = t(5155),
        r = t(2115),
        s = t(63),
        i = t(5704);
      function o() {
        return 'undefined' != typeof window;
      }
      function l() {
        return 'production';
      }
      function c() {
        return 'development' === ((o() ? window.vam : l()) || 'production');
      }
      function d(e) {
        return RegExp(`/${e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[/?#]|$)`);
      }
      function u(e) {
        return e.startsWith('http://') || e.startsWith('https://') || e.startsWith('/')
          ? e
          : `/${e}`;
      }
      function m(e) {
        return (
          (0, r.useEffect)(() => {
            var a;
            e.beforeSend && (null == (a = window.va) || a.call(window, 'beforeSend', e.beforeSend));
          }, [e.beforeSend]),
          (0, r.useEffect)(() => {
            !(function (e = { debug: !0 }, a) {
              var t;
              if (!o()) return;
              let {
                beforeSend: n,
                src: r,
                dataset: s,
              } = (function (e, a) {
                var t, n;
                let r = e;
                if (a)
                  try {
                    r = { ...(null == (t = JSON.parse(a)) ? void 0 : t.analytics), ...e };
                  } catch {}
                !(function (e = 'auto') {
                  if ('auto' === e) {
                    window.vam = l();
                    return;
                  }
                  window.vam = e;
                })(r.mode);
                let s = {
                  sdkn: '@vercel/analytics' + (r.framework ? `/${r.framework}` : ''),
                  sdkv: '2.0.1',
                };
                return (
                  r.disableAutoTrack && (s.disableAutoTrack = '1'),
                  r.viewEndpoint && (s.viewEndpoint = u(r.viewEndpoint)),
                  r.eventEndpoint && (s.eventEndpoint = u(r.eventEndpoint)),
                  r.sessionEndpoint && (s.sessionEndpoint = u(r.sessionEndpoint)),
                  c() && !1 === r.debug && (s.debug = 'false'),
                  r.dsn && (s.dsn = r.dsn),
                  r.endpoint
                    ? (s.endpoint = r.endpoint)
                    : r.basePath && (s.endpoint = u(`${r.basePath}/insights`)),
                  {
                    beforeSend: r.beforeSend,
                    src: (n = r).scriptSrc
                      ? u(n.scriptSrc)
                      : c()
                        ? 'https://va.vercel-scripts.com/v1/script.debug.js'
                        : n.basePath
                          ? u(`${n.basePath}/insights/script.js`)
                          : '/_vercel/insights/script.js',
                    dataset: s,
                  }
                );
              })(e, a);
              if (
                (window.va ||
                  (window.va = function (...e) {
                    (window.vaq || (window.vaq = []), window.vaq.push(e));
                  }),
                n && (null == (t = window.va) || t.call(window, 'beforeSend', n)),
                document.head.querySelector(`script[src*="${r}"]`))
              )
                return;
              let i = document.createElement('script');
              for (let [e, a] of ((i.src = r), Object.entries(s))) i.dataset[e] = a;
              ((i.defer = !0),
                (i.onerror = () => {
                  let e = c()
                    ? 'Please check if any ad blockers are enabled and try again.'
                    : 'Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.';
                  console.log(`[Vercel Web Analytics] Failed to load script from ${r}. ${e}`);
                }),
                document.head.appendChild(i));
            })(
              {
                framework: e.framework || 'react',
                basePath:
                  e.basePath ??
                  (function () {
                    if (void 0 !== i && void 0 !== i.env)
                      return i.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH;
                  })(),
                ...(void 0 !== e.route && { disableAutoTrack: !0 }),
                ...e,
              },
              e.configString ??
                (function () {
                  if (void 0 !== i && void 0 !== i.env)
                    return i.env.REACT_APP_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
                })(),
            );
          }, []),
          (0, r.useEffect)(() => {
            e.route &&
              e.path &&
              (function ({ route: e, path: a }) {
                var t;
                null == (t = window.va) || t.call(window, 'pageview', { route: e, path: a });
              })({ route: e.route, path: e.path });
          }, [e.route, e.path]),
          null
        );
      }
      function p(e) {
        let { route: a, path: t } = (() => {
          let e = (0, s.useParams)(),
            a = (0, s.useSearchParams)(),
            t = (0, s.usePathname)();
          return e
            ? {
                route: (function (e, a) {
                  if (!e || !a) return e;
                  let t = e;
                  try {
                    let e = Object.entries(a);
                    for (let [a, n] of e)
                      if (!Array.isArray(n)) {
                        let e = d(n);
                        e.test(t) && (t = t.replace(e, `/[${a}]`));
                      }
                    for (let [a, n] of e)
                      if (Array.isArray(n)) {
                        let e = d(n.join('/'));
                        e.test(t) && (t = t.replace(e, `/[...${a}]`));
                      }
                    return t;
                  } catch {
                    return e;
                  }
                })(t, Object.keys(e).length ? e : Object.fromEntries(a.entries())),
                path: t,
              }
            : { route: null, path: t };
        })();
        return r.createElement(m, {
          path: t,
          route: a,
          ...e,
          basePath: (function () {
            if (void 0 !== i && void 0 !== i.env)
              return i.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH;
          })(),
          configString: (function () {
            if (void 0 !== i && void 0 !== i.env)
              return '{"analytics":{"scriptSrc":"996d82290936b98c/script.js","viewEndpoint":"996d82290936b98c/view","eventEndpoint":"996d82290936b98c/event","sessionEndpoint":"996d82290936b98c/session"},"speedInsights":{"scriptSrc":"0ff3adb6bbf726ba/script.js","endpoint":"0ff3adb6bbf726ba/vitals"}}';
          })(),
          framework: 'next',
        });
      }
      function Q(e) {
        return r.createElement(r.Suspense, { fallback: null }, r.createElement(p, { ...e }));
      }
      var h = t(6380),
        f = t(9573),
        v = t(5857);
      function b(e) {
        if ((0, h.Y)() || new URL(e.url).pathname.startsWith('/panel')) return null;
        let a = new URL(e.url);
        return (
          (a.search = ''),
          (a.hash = ''),
          a.pathname.startsWith('/i/') && (a.pathname = '/i/[informe]'),
          { ...e, url: a.toString() }
        );
      }
      function g() {
        return (
          (0, r.useEffect)(() => {
            ((0, f.lb)(), (0, v.j)());
          }, []),
          (0, n.jsx)(Q, { beforeSend: b })
        );
      }
    },
    5690: (e, a, t) => {
      'use strict';
      t.d(a, { D: () => m, y: () => u });
      var n = t(5155),
        r = t(2115),
        s = t(2619),
        i = t.n(s),
        o = t(63),
        l = t(9977),
        c = t(9463);
      let d = [
        {
          href: '/app',
          label: 'Inicio',
          corto: 'Inicio',
          icon: 'home',
          tambien: ['/mi-compra', '/presupuesto', '/comparar', '/zonas'],
        },
        { href: '/analizar', label: 'Analizar piso', corto: 'Analizar', icon: 'search' },
        { href: '/mis-pisos', label: 'Mis pisos', corto: 'Mis pisos', icon: 'bookmark' },
        {
          href: '/academia',
          label: 'Academia',
          corto: 'Academia',
          icon: 'spark',
          tambien: ['/academia/senales-de-chollo'],
        },
        { href: '/perfil', label: 'Perfil', corto: 'Perfil', icon: 'users', tambien: ['/cuenta'] },
      ];
      function u() {
        let [e, a] = (0, r.useState)(null);
        return (
          (0, r.useEffect)(() => {
            let e = () => a((0, c.p0)().length);
            return (
              e(),
              window.addEventListener(c.vl, e),
              window.addEventListener('storage', e),
              () => {
                (window.removeEventListener(c.vl, e), window.removeEventListener('storage', e));
              }
            );
          }, []),
          e
        );
      }
      function m() {
        let e = (0, o.usePathname)(),
          a = u();
        return (0, n.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, n.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((t) => {
              let r = [t.href, ...(t.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, n.jsxs)(
                i(),
                {
                  href: t.href,
                  className: `app-nav-item${r ? ' on' : ''}`,
                  'aria-current': r ? 'page' : void 0,
                  children: [
                    (0, n.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, n.jsx)(l.I, { name: t.icon, size: 22 }),
                        '/mis-pisos' === t.href && a
                          ? (0, n.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${a} guardados`,
                              children: a,
                            })
                          : null,
                      ],
                    }),
                    (0, n.jsx)('span', { className: 'app-nav-l desk-only', children: t.label }),
                    (0, n.jsx)('span', { className: 'app-nav-l mob-only', children: t.corto }),
                  ],
                },
                t.href,
              );
            }),
          }),
        });
      }
    },
    5857: (e, a, t) => {
      'use strict';
      t.d(a, { Z: () => o, j: () => l });
      var n = t(6380);
      let r = [
        [/(^|\.)tiktok\.com$/, 'tiktok'],
        [/(^|\.)google\.[a-z.]+$/, 'google'],
        [/(^|\.)(instagram\.com|l\.instagram\.com)$/, 'instagram'],
        [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'],
        [/(^|\.)(x\.com|t\.co|twitter\.com)$/, 'x'],
        [/(^|\.)youtube\.com$/, 'youtube'],
        [/(^|\.)bing\.com$/, 'bing'],
        [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai)$/, 'ia'],
        [/(^|\.)whatsapp\.(com|net)$/, 'whatsapp'],
      ];
      var s = t(9573);
      let i = new Set();
      function o(e, a = '') {
        if ((0, n.Y)() || location.pathname.startsWith('/panel')) return;
        let t = e + a;
        if (!i.has(t)) {
          i.add(t);
          try {
            let a = JSON.stringify({
                tipo: e,
                ruta: location.pathname,
                ref: (function (e, a, t = 'adri-basterra.github.io/pisito') {
                  let n;
                  if (a && /^[\w-]{1,40}$/.test(a)) return a.toLowerCase();
                  if (!e) return 'directo';
                  try {
                    n = new URL(e).hostname.toLowerCase().replace(/^www\./, '');
                  } catch {
                    return 'directo';
                  }
                  if (
                    n === t ||
                    n.endsWith('.' + t) ||
                    n.endsWith('.vercel.app') ||
                    'localhost' === n
                  )
                    return 'interno';
                  for (let [e, a] of r) if (e.test(n)) return a;
                  return n.slice(0, 60);
                })(document.referrer, (0, s.D2)()?.source),
                movil: matchMedia('(max-width: 768px)').matches,
              }),
              t = new Blob([a], { type: 'application/json' });
            navigator.sendBeacon?.('/api/evento', t) ||
              fetch('/api/evento', { method: 'POST', body: a, keepalive: !0 }).catch(() => {});
          } catch {}
        }
      }
      function l() {
        try {
          if (
            sessionStorage.getItem('pc-v') ||
            (0, n.Y)() ||
            location.pathname.startsWith('/panel')
          )
            return;
          sessionStorage.setItem('pc-v', '1');
        } catch {
          return;
        }
        o('visita');
      }
    },
    6380: (e, a, t) => {
      'use strict';
      t.d(a, { Y: () => r });
      let n = 'pc-interno';
      function r() {
        if (navigator.webdriver) return !0;
        try {
          let e = new URLSearchParams(location.search).get('yo');
          return (
            '1' === e && localStorage.setItem(n, '1'),
            '0' === e && localStorage.removeItem(n),
            '1' === localStorage.getItem(n)
          );
        } catch {
          return !1;
        }
      }
    },
    6488: () => {},
    6844: () => {},
    7771: (e, a, t) => {
      'use strict';
      t.d(a, { WaitlistForm: () => l });
      var n = t(5155),
        r = t(2115),
        s = t(2619),
        i = t.n(s),
        o = t(9977);
      function l({
        origen: e,
        cta: a = 'Av\xedsame',
        extra: t,
        compact: s,
        okMsg: l,
        nota: c,
        inputId: d,
      }) {
        let u = (0, r.useId)(),
          m = d ?? u,
          [p, Q] = (0, r.useState)('idle'),
          [h, f] = (0, r.useState)('');
        async function v(a) {
          a.preventDefault();
          let n = new FormData(a.currentTarget);
          (Q('enviando'), f(''));
          try {
            let a = Object.fromEntries(
                [...new URLSearchParams(window.location.search)].filter(([e]) =>
                  e.startsWith('utm_'),
                ),
              ),
              r = await fetch('/api/lista-espera', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: n.get('email'),
                  web: n.get('web'),
                  origen: e,
                  utm: a,
                  extra: t,
                }),
              }),
              s = await r.json().catch(() => ({}));
            if (!r.ok) throw Error(s.error ?? 'No hemos podido guardarte. Int\xe9ntalo de nuevo.');
            Q('ok');
          } catch (e) {
            (Q('error'), f(e instanceof Error ? e.message : 'Error inesperado'));
          }
        }
        return 'ok' === p
          ? (0, n.jsxs)('p', {
              className: 'msg-ok',
              role: 'status',
              children: [
                (0, n.jsx)(o.I, { name: 'check', size: 18 }),
                ' ',
                l ?? '\xa1Listo! Te escribiremos con las novedades.',
              ],
            })
          : (0, n.jsxs)('form', {
              onSubmit: v,
              children: [
                (0, n.jsxs)('div', {
                  className: 'inline-form',
                  children: [
                    (0, n.jsx)('label', { htmlFor: m, className: 'hp', children: 'Email' }),
                    (0, n.jsx)('input', {
                      id: m,
                      className: 'input',
                      type: 'email',
                      name: 'email',
                      required: !0,
                      autoComplete: 'email',
                      inputMode: 'email',
                      placeholder: 'tu@email.com',
                    }),
                    (0, n.jsx)('input', {
                      className: 'hp',
                      tabIndex: -1,
                      autoComplete: 'off',
                      name: 'web',
                      'aria-hidden': 'true',
                    }),
                    (0, n.jsx)('button', {
                      className: 'btn btn-primary',
                      'data-compact': s ? '' : void 0,
                      type: 'submit',
                      disabled: 'enviando' === p,
                      children: 'enviando' === p ? 'Guardando…' : a,
                    }),
                  ],
                }),
                'error' === p &&
                  (0, n.jsx)('p', {
                    className: 'msg-err small',
                    role: 'alert',
                    style: { marginTop: 8 },
                    children: h,
                  }),
                (0, n.jsx)('p', {
                  className: 'xsmall muted',
                  style: { marginTop: 8, marginBottom: 0 },
                  children:
                    c ??
                    (0, n.jsxs)(n.Fragment, {
                      children: [
                        'Sin spam. Baja con un clic. ',
                        (0, n.jsx)(i(), { href: '/legal/privacidad', children: 'Privacidad' }),
                        '.',
                      ],
                    }),
                }),
              ],
            });
      }
    },
    8025: () => {},
    8157: (e, a, t) => {
      'use strict';
      t.d(a, { Header: () => x });
      var n = t(5155),
        r = t(2115),
        s = t(2619),
        i = t.n(s),
        o = t(63),
        l = t(8913);
      let c = {
          horizontal: {
            viewBox: '0 -76 8033 850',
            mark: 'translate(0 -60) scale(62.5) translate(-1.89 -5.6)',
            word: 'translate(1580 0)',
            ratio: 8033 / 850,
          },
          apilado: {
            viewBox: '49 0 6404 2900',
            mark: 'translate(1987 0) scale(125) translate(-1.89 -5.6)',
            word: 'translate(0 2100)',
            ratio: 6404 / 2900,
          },
        },
        d = {
          color: {},
          negativo: { '--logo-mark': 'var(--mint)', color: '#fff' },
          mono: { '--logo-mark': 'currentColor' },
        };
      function u({
        layout: e = 'horizontal',
        variant: a = 'color',
        className: t,
        title: r = l.FB.nombre,
        decorative: s = !1,
      }) {
        let i = c[e];
        return (0, n.jsxs)('svg', {
          viewBox: i.viewBox,
          className: ['logo-svg', `logo-${e}`, t].filter(Boolean).join(' '),
          style: d[a],
          ...(s ? { 'aria-hidden': !0 } : { role: 'img', 'aria-label': r }),
          children: [
            (0, n.jsx)('path', {
              d: 'M2.29 12.98A1.4 1.4 0 0 1 2.29 11.02L7.21 6.02A1.4 1.4 0 0 1 8.21 5.6L11.92 5.6A1.2 1.2 0 0 1 13.12 6.8L13.12 9.7A0.5 0.5 0 0 0 13.62 10.2L21.12 10.2A1 1 0 0 1 22.12 11.2L22.12 16.8A1 1 0 0 1 21.12 17.8L19.52 17.8A0.6 0.6 0 0 1 18.92 17.2L18.92 16.3A0.5 0.5 0 0 0 18.42 15.8L16.72 15.8A0.6 0.6 0 0 1 16.12 15.2L16.12 14.3A0.5 0.5 0 0 0 15.62 13.8L13.72 13.8A0.6 0.6 0 0 0 13.12 14.4L13.12 17.2A1.2 1.2 0 0 1 11.92 18.4L8.21 18.4A1.4 1.4 0 0 1 7.21 17.98ZM5.72 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z',
              transform: i.mark,
              fillRule: 'evenodd',
              className: 'lm',
              fill: '#0b5d47',
            }),
            (0, n.jsx)('path', {
              d: 'M166.8 531.2V397.6H317.6Q395.3 397.6 434.7 366.7Q474.1 335.9 474.1 266.2Q474.1 198.8 438.1 166.2Q402.1 133.7 329 133.7H166.8V0H340.5Q404.4 0 459.8 15.4Q515.3 30.8 556.4 63.4Q597.5 96 620.4 145.7Q643.2 195.4 643.2 265.1Q643.2 351.9 603.8 411.9Q564.4 471.8 489 501.5Q413.6 531.2 302.8 531.2ZM49.1 754V0H213.6V754Z M683.2 754V438.7L682 154.2H826L822.6 403.3H831.7Q838.6 306.2 859.1 248.5Q879.7 190.8 911.1 165.7Q942.5 140.5 982.5 140.5Q1001.9 140.5 1023.1 145.7Q1044.2 150.8 1065.9 162.2L1056.8 343.9Q1033.9 331.3 1011.1 325Q988.2 318.7 968.8 318.7Q930 318.7 902.5 342.7Q875.1 366.7 860.8 413Q846.6 459.3 846.6 525.5V754Z M1101.3 754V154.2H1265.8V754ZM1182.4 102.8Q1134.5 102.8 1109.3 82.3Q1084.2 61.7 1084.2 24Q1084.2 -14.9 1109.3 -35.4Q1134.5 -56 1182.4 -56Q1230.4 -56 1256.1 -35.4Q1281.8 -14.9 1281.8 24Q1281.8 61.7 1256.1 82.3Q1230.4 102.8 1182.4 102.8Z M1332.1 754V437.6L1331 154.2H1472.6L1469.2 407.9H1478.3Q1486.3 310.7 1509.8 251.3Q1533.2 191.9 1573.2 165.1Q1613.2 138.2 1669.1 138.2Q1726.3 138.2 1762.2 167.4Q1798.2 196.5 1814.8 255.9Q1831.4 315.3 1827.9 407.9H1838.2Q1845.1 311.9 1870.2 252.5Q1895.3 193.1 1936.5 165.7Q1977.6 138.2 2035.9 138.2Q2082.7 138.2 2117 155.4Q2151.3 172.5 2174.1 206.8Q2197 241.1 2208.4 293Q2219.8 345 2219.8 415.9V754H2055.3V430.7Q2055.3 381.6 2047.3 348.5Q2039.3 315.3 2022.2 299.9Q2005 284.5 1978.7 284.5Q1943.3 284.5 1915.9 314.2Q1888.5 343.9 1872.5 402.1Q1856.5 460.4 1856.5 547.2V754H1695.4V426.1Q1695.4 377 1686.8 346.2Q1678.3 315.3 1661.1 299.9Q1644 284.5 1617.7 284.5Q1584.6 284.5 1557.2 311.3Q1529.8 338.2 1513.2 396.4Q1496.6 454.7 1496.6 547.2V754Z M2561.4 770Q2480.3 770 2423.7 746Q2367.2 722 2331.8 679.8Q2296.3 637.5 2280.4 582.7Q2264.4 527.8 2264.4 465Q2264.4 399.9 2280.9 341Q2297.5 282.2 2331.8 236.5Q2366 190.8 2420.9 164.5Q2475.7 138.2 2550 138.2Q2624.2 138.2 2677.9 163.9Q2731.6 189.6 2764.2 235.3Q2796.7 281 2807.6 342.2Q2818.5 403.3 2808.2 476.4L2366 483.3V390.7L2682.5 383.9L2659.7 437.6Q2665.4 385 2655.1 347.3Q2644.8 309.6 2619.1 289.6Q2593.4 269.6 2550 269.6Q2504.3 269.6 2476.3 293Q2448.3 316.5 2435.7 358.7Q2423.2 401 2423.2 457Q2423.2 554.1 2458 599.8Q2492.9 645.5 2562.5 645.5Q2594.5 645.5 2615.7 636.9Q2636.8 628.4 2649.9 612.9Q2663.1 597.5 2668.2 576.9Q2673.4 556.4 2672.2 532.4L2823 541.5Q2825.3 581.5 2813.3 622.1Q2801.3 662.6 2771 695.8Q2740.8 728.9 2688.8 749.5Q2636.8 770 2561.4 770Z M2866.4 754V438.7L2865.3 154.2H3009.2L3005.8 403.3H3015Q3021.8 306.2 3042.4 248.5Q3062.9 190.8 3094.4 165.7Q3125.8 140.5 3165.8 140.5Q3185.2 140.5 3206.3 145.7Q3227.5 150.8 3249.2 162.2L3240 343.9Q3217.2 331.3 3194.3 325Q3171.5 318.7 3152.1 318.7Q3113.2 318.7 3085.8 342.7Q3058.4 366.7 3044.1 413Q3029.8 459.3 3029.8 525.5V754Z M3441.1 770Q3394.3 770 3353.7 753.5Q3313.1 736.9 3287.4 701.5Q3261.7 666.1 3261.7 606.6Q3261.7 551.8 3282.9 517Q3304 482.1 3340.6 461.6Q3377.1 441 3420.5 429.6Q3463.9 418.1 3508.5 410.1Q3569.1 398.7 3599.3 392.4Q3629.6 386.2 3639.9 376.4Q3650.2 366.7 3650.2 349.6Q3650.2 310.7 3622.7 290.8Q3595.3 270.8 3550.8 270.8Q3524.5 270.8 3497.1 280.5Q3469.7 290.2 3451.9 315.3Q3434.2 340.5 3434.2 385L3286.9 372.4Q3286.9 303.9 3310.3 258.8Q3333.7 213.6 3373.7 187.4Q3413.7 161.1 3461.7 149.7Q3509.6 138.2 3556.5 138.2Q3641 138.2 3697.6 169.7Q3754.1 201.1 3782.7 261.6Q3811.3 322.2 3811.3 410.1V518.7Q3811.3 557.5 3811.3 596.9Q3811.3 636.4 3811.8 675.8Q3812.4 715.2 3812.4 754H3667.3Q3668.4 710.6 3669.6 666.1Q3670.7 621.5 3670.7 573.5H3663.9Q3658.2 627.2 3628.5 671.8Q3598.8 716.3 3550.8 743.2Q3502.8 770 3441.1 770ZM3505.1 647.8Q3527.9 647.8 3553.6 638.1Q3579.3 628.4 3601 608.4Q3622.7 588.4 3636.5 555.8Q3650.2 523.2 3650.2 476.4L3651.3 450.1L3681 444.4Q3671.9 460.4 3648.5 469.6Q3625 478.7 3596.5 483.8Q3567.9 489 3538.2 494.7Q3508.5 500.4 3483.4 509.5Q3458.2 518.7 3442.8 535.2Q3427.4 551.8 3427.4 580.4Q3427.4 612.4 3449.1 630.1Q3470.8 647.8 3505.1 647.8Z M4425.9 770Q4333.4 770 4266.5 739.7Q4199.7 709.5 4156.3 655.2Q4112.9 600.9 4092.3 530.7Q4071.7 460.4 4071.7 379.3Q4071.7 295.9 4092.9 223.9Q4114 151.9 4156.8 98.3Q4199.7 44.6 4266 14.3Q4332.2 -16 4422.5 -16Q4501.3 -16 4558.4 6.3Q4615.5 28.6 4651.5 68Q4687.5 107.4 4702.4 159.4Q4717.2 211.4 4712.7 268.5L4560.7 287.9Q4561.9 235.3 4545.3 198.2Q4528.7 161.1 4496.7 141.1Q4464.7 121.1 4417.9 121.1Q4377.9 121.1 4345.9 137.1Q4313.9 153.1 4291.1 184.5Q4268.2 215.9 4256.2 262.8Q4244.2 309.6 4244.2 372.4Q4244.2 453.6 4264.8 511.8Q4285.4 570.1 4327.1 601.5Q4368.8 632.9 4429.3 632.9Q4485.3 632.9 4519 607.8Q4552.7 582.7 4567.6 537.5Q4582.4 492.4 4579 434.1L4734.4 449Q4740.1 513 4724.7 570.7Q4709.2 628.4 4672.1 673.5Q4635 718.6 4573.8 744.3Q4512.7 770 4425.9 770Z M4935.4 770Q4888.6 770 4848 753.5Q4807.5 736.9 4781.8 701.5Q4756.1 666.1 4756.1 606.6Q4756.1 551.8 4777.2 517Q4798.3 482.1 4834.9 461.6Q4871.5 441 4914.9 429.6Q4958.3 418.1 5002.8 410.1Q5063.4 398.7 5093.7 392.4Q5123.9 386.2 5134.2 376.4Q5144.5 366.7 5144.5 349.6Q5144.5 310.7 5117.1 290.8Q5089.7 270.8 5045.1 270.8Q5018.8 270.8 4991.4 280.5Q4964 290.2 4946.3 315.3Q4928.6 340.5 4928.6 385L4781.2 372.4Q4781.2 303.9 4804.6 258.8Q4828 213.6 4868 187.4Q4908 161.1 4956 149.7Q5004 138.2 5050.8 138.2Q5135.4 138.2 5191.9 169.7Q5248.5 201.1 5277 261.6Q5305.6 322.2 5305.6 410.1V518.7Q5305.6 557.5 5305.6 596.9Q5305.6 636.4 5306.2 675.8Q5306.7 715.2 5306.7 754H5161.6Q5162.8 710.6 5163.9 666.1Q5165.1 621.5 5165.1 573.5H5158.2Q5152.5 627.2 5122.8 671.8Q5093.1 716.3 5045.1 743.2Q4997.1 770 4935.4 770ZM4999.4 647.8Q5022.3 647.8 5048 638.1Q5073.7 628.4 5095.4 608.4Q5117.1 588.4 5130.8 555.8Q5144.5 523.2 5144.5 476.4L5145.6 450.1L5175.4 444.4Q5166.2 460.4 5142.8 469.6Q5119.4 478.7 5090.8 483.8Q5062.2 489 5032.5 494.7Q5002.8 500.4 4977.7 509.5Q4952.6 518.7 4937.1 535.2Q4921.7 551.8 4921.7 580.4Q4921.7 612.4 4943.4 630.1Q4965.1 647.8 4999.4 647.8Z M5620.9 770Q5561.5 770 5510.7 758Q5459.8 746 5422.7 719.8Q5385.6 693.5 5366.1 649.5Q5346.7 605.5 5350.1 543.8L5494.1 530.1Q5495.2 572.4 5511.2 599.2Q5527.2 626.1 5556.4 638.1Q5585.5 650.1 5626.6 650.1Q5670 650.1 5698.6 635.8Q5727.2 621.5 5727.2 589.5Q5727.2 570.1 5715.2 558.7Q5703.2 547.2 5675.8 538.1Q5648.3 529 5601.5 517.5Q5546.7 505 5501 490.7Q5455.3 476.4 5422.1 456.4Q5389 436.4 5371.3 406.1Q5353.6 375.9 5353.6 331.3Q5353.6 270.8 5386.1 227.9Q5418.7 185.1 5476.4 161.7Q5534.1 138.2 5609.5 138.2Q5678 138.2 5736.9 159.9Q5795.7 181.7 5830 230.2Q5864.3 278.8 5856.3 358.7L5714.6 372.4Q5718 335.9 5704.3 310.7Q5690.6 285.6 5663.8 272.5Q5636.9 259.3 5600.3 259.3Q5556.9 259.3 5532.4 275.9Q5507.8 292.5 5507.8 318.7Q5507.8 340.5 5523.2 354.2Q5538.7 367.9 5568.4 376.4Q5598.1 385 5643.8 395.3Q5682.6 403.3 5724.3 415.3Q5766 427.3 5802 447.3Q5838 467.3 5860.3 501Q5882.5 534.7 5882.5 587.2Q5882.5 642.1 5852.3 683.8Q5822 725.5 5763.7 747.7Q5705.5 770 5620.9 770Z M6081.3 770Q6034.5 770 5993.9 753.5Q5953.4 736.9 5927.7 701.5Q5902 666.1 5902 606.6Q5902 551.8 5923.1 517Q5944.2 482.1 5980.8 461.6Q6017.3 441 6060.8 429.6Q6104.2 418.1 6148.7 410.1Q6209.3 398.7 6239.6 392.4Q6269.8 386.2 6280.1 376.4Q6290.4 366.7 6290.4 349.6Q6290.4 310.7 6263 290.8Q6235.6 270.8 6191 270.8Q6164.7 270.8 6137.3 280.5Q6109.9 290.2 6092.2 315.3Q6074.5 340.5 6074.5 385L5927.1 372.4Q5927.1 303.9 5950.5 258.8Q5973.9 213.6 6013.9 187.4Q6053.9 161.1 6101.9 149.7Q6149.9 138.2 6196.7 138.2Q6281.3 138.2 6337.8 169.7Q6394.4 201.1 6422.9 261.6Q6451.5 322.2 6451.5 410.1V518.7Q6451.5 557.5 6451.5 596.9Q6451.5 636.4 6452.1 675.8Q6452.6 715.2 6452.6 754H6307.5Q6308.7 710.6 6309.8 666.1Q6311 621.5 6311 573.5H6304.1Q6298.4 627.2 6268.7 671.8Q6239 716.3 6191 743.2Q6143 770 6081.3 770ZM6145.3 647.8Q6168.2 647.8 6193.9 638.1Q6219.6 628.4 6241.3 608.4Q6263 588.4 6276.7 555.8Q6290.4 523.2 6290.4 476.4L6291.5 450.1L6321.2 444.4Q6312.1 460.4 6288.7 469.6Q6265.3 478.7 6236.7 483.8Q6208.1 489 6178.4 494.7Q6148.7 500.4 6123.6 509.5Q6098.5 518.7 6083 535.2Q6067.6 551.8 6067.6 580.4Q6067.6 612.4 6089.3 630.1Q6111 647.8 6145.3 647.8Z',
              transform: i.word,
              fill: 'currentColor',
            }),
          ],
        });
      }
      function m({
        onClick: e,
        variant: a = 'color',
        layout: t = 'horizontal',
        href: r = '/',
        className: s,
      }) {
        return (0, n.jsx)(i(), {
          href: r,
          className: ['logo', s].filter(Boolean).join(' '),
          'aria-label': `${l.FB.nombre}, inicio`,
          onClick: e,
          children: (0, n.jsx)(u, { layout: t, variant: a, decorative: !0 }),
        });
      }
      var p = t(9977),
        Q = t(5690),
        h = t(4225),
        f = t(258),
        v = t(4772);
      function b({ entrado: e }) {
        return (0, n.jsx)('header', {
          className: 'app-top',
          children: (0, n.jsxs)('div', {
            className: 'container app-top-in',
            children: [
              (0, n.jsx)(m, { href: '/app' }),
              (0, n.jsxs)(i(), {
                href: '/perfil',
                className: 'app-top-perfil',
                'aria-label': e ? 'Mi perfil' : 'Entrar',
                children: [
                  (0, n.jsx)(p.I, { name: 'users', size: 20 }),
                  (0, n.jsx)('span', { children: e ? 'Perfil' : 'Entrar' }),
                ],
              }),
            ],
          }),
        });
      }
      var g = t(3956);
      let w = { analizar: !1, misPisos: !1, presupuesto: !1 },
        y = [
          { href: '/academia', label: 'Precios' },
          { href: '/#faq', label: 'Preguntas' },
          ...(w.analizar ? [{ href: '/analizar', label: 'Analizar un piso', movil: !0 }] : []),
          ...(w.misPisos ? [{ href: '/mis-pisos', label: 'Mis pisos', contador: !0 }] : []),
          ...(w.presupuesto ? [{ href: '/presupuesto', label: 'Mi presupuesto', movil: !0 }] : []),
        ];
      function x() {
        let [e, a] = (0, r.useState)(!1),
          [t, s] = (0, r.useState)(!1),
          [l, c] = (0, r.useState)(!1),
          d = (0, o.usePathname)(),
          u = (0, Q.y)(),
          w = (e) =>
            (0, n.jsxs)(n.Fragment, {
              children: [
                e.label,
                e.contador && u
                  ? (0, n.jsx)('span', {
                      className: 'nav-count',
                      'aria-label': `${u} guardados`,
                      children: u,
                    })
                  : null,
              ],
            });
        return ((0, r.useEffect)(() => {
          let e = () => s(window.scrollY > 8);
          return (
            e(),
            window.addEventListener('scroll', e, { passive: !0 }),
            () => window.removeEventListener('scroll', e)
          );
        }, []),
        (0, r.useEffect)(() => {
          (0, h.zE)().then((e) => {
            (c(!!e?.entrado), e?.entrado && e.activo && (0, f.HH)());
          });
        }, []),
        (0, r.useEffect)(() => a(!1), [d]),
        (0, r.useEffect)(() => {
          document.body.style.overflow = e ? 'hidden' : '';
          let t = (e) => 'Escape' === e.key && a(!1);
          return (
            e && document.addEventListener('keydown', t),
            () => {
              ((document.body.style.overflow = ''), document.removeEventListener('keydown', t));
            }
          );
        }, [e]),
        !0)
          ? (0, n.jsx)(b, { entrado: l })
          : (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsx)('div', {
                  className: 'announce',
                  children: g.oW.activo
                    ? (0, n.jsx)(n.Fragment, {
                        children: (0, n.jsxs)(i(), {
                          href: '/#pagar',
                          className: 'announce-link',
                          children: [
                            (0, n.jsxs)('strong', {
                              children: ['−', g.oW.pct, ' % de bienvenida:'],
                            }),
                            ' empieza por ',
                            g.no,
                            ' →',
                          ],
                        }),
                      })
                    : (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsxs)('strong', {
                            children: [g.vx.dias, ' d\xedas de devoluci\xf3n, sin preguntas'],
                          }),
                          (0, n.jsxs)('span', {
                            className: 'announce-long',
                            children: [
                              ' \xb7 desde ',
                              h.sd.mensual.eur,
                              ' €/mes \xb7 cancela cuando quieras',
                            ],
                          }),
                          ' ',
                          (0, n.jsx)(i(), { href: '/academia', children: 'Ver planes →' }),
                        ],
                      }),
                }),
                (0, n.jsxs)('header', {
                  className: `header${t || e ? ' scrolled' : ''}`,
                  children: [
                    (0, n.jsxs)('div', {
                      className: 'container header-inner',
                      children: [
                        (0, n.jsx)(m, { onClick: () => a(!1) }),
                        (0, n.jsx)('nav', {
                          className: 'nav',
                          'aria-label': 'Principal',
                          children: y
                            .filter((e) => !e.movil)
                            .map((e) =>
                              (0, n.jsx)(
                                i(),
                                {
                                  href: e.href,
                                  'aria-current': d === e.href ? 'page' : void 0,
                                  children: w(e),
                                },
                                e.href,
                              ),
                            ),
                        }),
                        (0, n.jsxs)('div', {
                          className: 'header-actions',
                          children: [
                            (0, n.jsxs)(i(), {
                              href: '/perfil',
                              className: 'hdr-entrar',
                              'aria-label': l ? 'Mi cuenta' : 'Entrar en tu cuenta',
                              children: [
                                (0, n.jsx)(p.I, { name: 'users', size: 20 }),
                                ' ',
                                (0, n.jsx)('span', { children: l ? 'Mi cuenta' : 'Entrar' }),
                              ],
                            }),
                            l
                              ? (0, n.jsx)(i(), {
                                  href: '/app',
                                  className: 'btn btn-sm btn-primary hdr-cta',
                                  children: 'Abrir la app',
                                })
                              : (0, n.jsx)(i(), {
                                  href: '/#pagar',
                                  className: 'btn btn-sm btn-primary hdr-cta',
                                  children: '/' === d ? 'Empezar' : 'Ver planes',
                                }),
                            (0, n.jsx)('button', {
                              type: 'button',
                              className: 'burger',
                              'aria-label': e ? 'Cerrar men\xfa' : 'Abrir men\xfa',
                              'aria-expanded': e,
                              'aria-controls': 'menu-movil',
                              onClick: () => a((e) => !e),
                              children: (0, n.jsx)(p.I, { name: e ? 'x' : 'menu', size: 22 }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    e &&
                      (0, n.jsxs)('div', {
                        id: 'menu-movil',
                        className: 'mobile-menu',
                        children: [
                          (0, n.jsxs)('nav', {
                            'aria-label': 'Men\xfa m\xf3vil',
                            children: [
                              (0, n.jsxs)(i(), {
                                href: '/perfil',
                                className: 'mm-link mm-entrar',
                                onClick: () => a(!1),
                                children: [
                                  (0, n.jsxs)('span', {
                                    children: [
                                      (0, n.jsx)(p.I, { name: 'users', size: 18 }),
                                      ' ',
                                      l ? 'Mi cuenta' : 'Entrar en mi cuenta',
                                    ],
                                  }),
                                  (0, n.jsx)(p.I, { name: 'arrow', size: 18 }),
                                ],
                              }),
                              y.map((e) =>
                                (0, n.jsxs)(
                                  i(),
                                  {
                                    href: e.href,
                                    className: 'mm-link',
                                    onClick: () => a(!1),
                                    children: [
                                      (0, n.jsx)('span', { children: w(e) }),
                                      (0, n.jsx)(p.I, { name: 'arrow', size: 18 }),
                                    ],
                                  },
                                  e.href,
                                ),
                              ),
                            ],
                          }),
                          (0, n.jsxs)('div', {
                            className: 'mm-offer',
                            children: [
                              (0, n.jsxs)(i(), {
                                href: '/academia',
                                className: 'btn btn-lg btn-primary',
                                onClick: () => a(!1),
                                children: [
                                  'Ver planes \xb7 ',
                                  g.oW.activo ? `−${g.oW.pct} %: desde ${g.no}` : `desde ${g.no}`,
                                  ' ',
                                  (0, n.jsx)(p.I, { name: 'arrow', size: 18 }),
                                ],
                              }),
                              (0, n.jsxs)('p', {
                                className: 'mm-note',
                                children: [
                                  (0, n.jsx)(p.I, { name: 'shield', size: 16 }),
                                  ' ',
                                  g.vx.sello,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            });
      }
    },
    8207: (e, a, t) => {
      'use strict';
      t.d(a, { AnclasSuaves: () => r });
      var n = t(2115);
      function r() {
        return (
          (0, n.useEffect)(() => {
            if (location.hash) {
              let e = document.getElementById(decodeURIComponent(location.hash.slice(1)));
              (history.replaceState(null, '', location.pathname + location.search),
                e && requestAnimationFrame(() => e.scrollIntoView({ behavior: 'instant' })));
            }
            let e = matchMedia('(prefers-reduced-motion: reduce)').matches;
            function a(a) {
              if (
                a.defaultPrevented ||
                0 !== a.button ||
                a.metaKey ||
                a.ctrlKey ||
                a.shiftKey ||
                a.altKey
              )
                return;
              let t = a.target?.closest?.("a[href*='#']");
              if (!t || '_blank' === t.target || t.classList.contains('skip')) return;
              let n = new URL(t.href, location.href);
              if (n.origin !== location.origin || n.pathname !== location.pathname || !n.hash)
                return;
              let r = document.getElementById(decodeURIComponent(n.hash.slice(1)));
              r && (a.preventDefault(), r.scrollIntoView({ behavior: e ? 'instant' : 'smooth' }));
            }
            return (
              document.addEventListener('click', a),
              () => document.removeEventListener('click', a)
            );
          }, []),
          null
        );
      }
    },
    8325: () => {},
    8913: (e, a, t) => {
      'use strict';
      t.d(a, { FB: () => r, Fb: () => s });
      var n = t(5704);
      let r = {
        nombre: 'Pisito',
        claim: '',
        descripcion:
          'Pega el anuncio de Idealista o Fotocasa y te decimos si el precio es justo, cu\xe1nto cuesta de verdad y cu\xe1nto ofrecer.',
        email: '',
        ciudadLanzamiento: 'Valencia',
        precioMes: 0,
        diasPrueba: 0,
        firma: '',
        dominio: 'adri-basterra.github.io/pisito',
      };
      n.env.NEXT_PUBLIC_SITE_URL ??
        (n.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${n.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      let s = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
    9573: (e, a, t) => {
      'use strict';
      t.d(a, { D2: () => o, ZX: () => c, lb: () => i, ru: () => l, tR: () => d });
      let n = 'pc-utm',
        r = 'pc-pendiente',
        s = (e) => (e && /^[\w-]{1,40}$/.test(e) ? e.toLowerCase() : null);
      function i() {
        try {
          let e = new URLSearchParams(location.search),
            a = s(e.get('utm_source'));
          if (!a || o()) return;
          localStorage.setItem(
            n,
            JSON.stringify({ source: a, campaign: s(e.get('utm_campaign')), t: Date.now() }),
          );
        } catch {}
      }
      function o() {
        try {
          let e = JSON.parse(localStorage.getItem(n) ?? 'null');
          if (!e?.source || Date.now() - e.t > 2592e6) return null;
          return e;
        } catch {
          return null;
        }
      }
      function l(e) {
        try {
          localStorage.setItem(r, e);
        } catch {}
      }
      function c() {
        try {
          let e = localStorage.getItem(r);
          return e && e.startsWith('/analizar?d=') ? e : null;
        } catch {
          return null;
        }
      }
      function d() {
        try {
          localStorage.removeItem(r);
        } catch {}
      }
    },
    9895: () => {},
  },
  (e) => {
    (e.O(0, [7264, 1687, 3343, 9558, 8033, 9977, 7582, 9463, 8441, 4197, 7358], () =>
      e((e.s = 311)),
    ),
      (_N_E = e.O()));
  },
]);
