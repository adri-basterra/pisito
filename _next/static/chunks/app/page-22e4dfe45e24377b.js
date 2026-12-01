(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8974],
  {
    1217: (e, t, a) => {
      (Promise.resolve().then(a.bind(a, 7594)),
        Promise.resolve().then(a.bind(a, 4487)),
        Promise.resolve().then(a.t.bind(a, 2619, 23)));
    },
    3956: (e, t, a) => {
      'use strict';
      a.d(t, { NB: () => l, no: () => c, oW: () => o, vR: () => s, vx: () => r, zv: () => i });
      var n = a(4225);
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
      let o = {
          activo: !0,
          codigo: 'PISITO50',
          pct: 50,
          promoId: 'promo_1UZ7MG4DPXhA6vxWCQlcZV79',
        },
        s = (e) => (o.activo ? Math.round(e * (100 - o.pct)) / 100 : e),
        i = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        c = i(s(n.sd.mensual.eur)),
        l = o.activo ? `Desbloquear \xb7 −${o.pct} %: desde ${c}` : `Desbloquear \xb7 desde ${c}`;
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
    4225: (e, t, a) => {
      'use strict';
      a.d(t, {
        A7: () => l,
        B$: () => m,
        EP: () => u,
        Gm: () => c,
        IX: () => g,
        OF: () => d,
        cu: () => f,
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
        o = 'pl_analisis_usados';
      function s(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function i(e, t) {
        try {
          localStorage.setItem(e, t);
        } catch {}
      }
      let c = {
        eur: 3 * n.mensual.eur - n.pase.eur,
        pct: Math.round((1 - n.pase.eur / (3 * n.mensual.eur)) * 100),
      };
      function l() {
        return 'mensual';
      }
      function u(e) {
        i(r, e);
      }
      function d() {
        try {
          localStorage.removeItem(r);
        } catch {}
      }
      let m = 'pl-acceso';
      async function p() {
        try {
          let e = await fetch('/api/acceso', { cache: 'no-store' });
          if (!e.ok) return null;
          let t = await e.json();
          return (
            t.entrado && (t.activo && t.plan ? u(t.plan) : d(), window.dispatchEvent(new Event(m))),
            t
          );
        } catch {
          return null;
        }
      }
      function h() {
        return Number(s(o) ?? '0') || 0;
      }
      function f() {
        i(o, String(h() + 1));
      }
      function g() {
        return !0;
      }
    },
    4487: (e, t, a) => {
      'use strict';
      a.d(t, { StickyCta: () => i });
      var n = a(5155),
        r = a(2115),
        o = a(4225),
        s = a(3956);
      function i({
        ocultarEn: e = ['planes', 'cta-final'],
        titulo: t = s.oW.activo ? `Empieza por ${s.no}` : `Desde ${o.sd.pase.porMes} €/mes`,
        sub: a = s.oW.activo
          ? `−${s.oW.pct} % de bienvenida aplicado`
          : `${s.vx.dias} d\xedas de devoluci\xf3n`,
        cta: i = 'Empezar ahora',
        origen: c = 'sticky',
        href: l = '#pagar',
      }) {
        let [u, d] = (0, r.useState)(!1),
          m = e.join(',');
        return (
          (0, r.useEffect)(() => {
            let e = new Set(),
              t = m
                .split(',')
                .map((e) => document.getElementById(e))
                .filter(Boolean),
              a = new IntersectionObserver((t) => {
                (t.forEach((t) => (t.isIntersecting ? e.add(t.target.id) : e.delete(t.target.id))),
                  n());
              });
            function n() {
              d(window.scrollY > 560 && 0 === e.size);
            }
            return (
              t.forEach((e) => a.observe(e)),
              n(),
              window.addEventListener('scroll', n, { passive: !0 }),
              () => {
                (window.removeEventListener('scroll', n), a.disconnect());
              }
            );
          }, [m]),
          (0, n.jsxs)('div', {
            className: `lp-sticky${u ? ' show' : ''}`,
            'aria-hidden': !u,
            children: [
              (0, n.jsxs)('div', {
                className: 'lp-sticky-txt',
                children: [(0, n.jsx)('b', { children: t }), (0, n.jsx)('span', { children: a })],
              }),
              (0, n.jsx)('a', {
                href: l,
                className: 'btn btn-primary',
                tabIndex: u ? 0 : -1,
                'data-origen': c,
                children: i,
              }),
            ],
          })
        );
      }
    },
    5857: (e, t, a) => {
      'use strict';
      a.d(t, { Z: () => i, j: () => c });
      var n = a(6380);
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
      var o = a(9573);
      let s = new Set();
      function i(e, t = '') {
        if ((0, n.Y)() || location.pathname.startsWith('/panel')) return;
        let a = e + t;
        if (!s.has(a)) {
          s.add(a);
          try {
            let t = JSON.stringify({
                tipo: e,
                ruta: location.pathname,
                ref: (function (e, t, a = 'adri-basterra.github.io/pisito') {
                  let n;
                  if (t && /^[\w-]{1,40}$/.test(t)) return t.toLowerCase();
                  if (!e) return 'directo';
                  try {
                    n = new URL(e).hostname.toLowerCase().replace(/^www\./, '');
                  } catch {
                    return 'directo';
                  }
                  if (
                    n === a ||
                    n.endsWith('.' + a) ||
                    n.endsWith('.vercel.app') ||
                    'localhost' === n
                  )
                    return 'interno';
                  for (let [e, t] of r) if (e.test(n)) return t;
                  return n.slice(0, 60);
                })(document.referrer, (0, o.D2)()?.source),
                movil: matchMedia('(max-width: 768px)').matches,
              }),
              a = new Blob([t], { type: 'application/json' });
            navigator.sendBeacon?.('/api/evento', a) ||
              fetch('/api/evento', { method: 'POST', body: t, keepalive: !0 }).catch(() => {});
          } catch {}
        }
      }
      function c() {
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
        i('visita');
      }
    },
    6380: (e, t, a) => {
      'use strict';
      a.d(t, { Y: () => r });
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
    7594: (e, t, a) => {
      'use strict';
      (a.r(t), a.d(t, { CheckoutLink: () => c }));
      var n = a(5155),
        r = a(2115),
        o = a(6380),
        s = a(5857),
        i = a(9573);
      function c({
        plan: e,
        className: t = 'btn btn-primary',
        children: a,
        origen: c,
        tabIndex: l,
      }) {
        let [u, d] = (0, r.useState)(!1),
          m = new URLSearchParams({ plan: e });
        c && m.set('o', c);
        let p = `/api/checkout?${m}`;
        async function h(t) {
          if (
            !t.metaKey &&
            !t.ctrlKey &&
            !t.shiftKey &&
            0 === t.button &&
            (t.preventDefault(), !u)
          ) {
            (d(!0), (0, s.Z)('clic_pago', e + (c ?? '')));
            try {
              let t = await fetch('/api/checkout', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    plan: e,
                    prueba: (0, o.Y)(),
                    origen: c,
                    utm: (0, i.D2)(),
                  }),
                }),
                a = await t.json().catch(() => ({}));
              window.location.assign(a.url ?? p);
            } catch {
              window.location.assign(p);
            }
          }
        }
        return (
          (0, r.useEffect)(() => {
            let e = () => d(!1);
            return (
              window.addEventListener('pageshow', e),
              () => window.removeEventListener('pageshow', e)
            );
          }, []),
          (0, n.jsx)('a', {
            href: p,
            onClick: h,
            className: t,
            rel: 'nofollow',
            'data-plan': e,
            tabIndex: l,
            'data-cargando': u || void 0,
            children: u
              ? (0, n.jsxs)('span', {
                  className: 'pago-cargando',
                  role: 'status',
                  children: [
                    (0, n.jsx)('span', { className: 'pago-spin', 'aria-hidden': 'true' }),
                    ' Abriendo pago seguro…',
                  ],
                })
              : a,
          })
        );
      }
    },
    9573: (e, t, a) => {
      'use strict';
      a.d(t, { D2: () => i, ZX: () => l, lb: () => s, ru: () => c, tR: () => u });
      let n = 'pc-utm',
        r = 'pc-pendiente',
        o = (e) => (e && /^[\w-]{1,40}$/.test(e) ? e.toLowerCase() : null);
      function s() {
        try {
          let e = new URLSearchParams(location.search),
            t = o(e.get('utm_source'));
          if (!t || i()) return;
          localStorage.setItem(
            n,
            JSON.stringify({ source: t, campaign: o(e.get('utm_campaign')), t: Date.now() }),
          );
        } catch {}
      }
      function i() {
        try {
          let e = JSON.parse(localStorage.getItem(n) ?? 'null');
          if (!e?.source || Date.now() - e.t > 2592e6) return null;
          return e;
        } catch {
          return null;
        }
      }
      function c(e) {
        try {
          localStorage.setItem(r, e);
        } catch {}
      }
      function l() {
        try {
          let e = localStorage.getItem(r);
          return e && e.startsWith('/analizar?d=') ? e : null;
        } catch {
          return null;
        }
      }
      function u() {
        try {
          localStorage.removeItem(r);
        } catch {}
      }
    },
  },
  (e) => {
    (e.O(0, [8441, 4197, 7358], () => e((e.s = 1217))), (_N_E = e.O()));
  },
]);
