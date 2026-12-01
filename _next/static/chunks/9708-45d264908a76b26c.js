'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9708],
  {
    3956: (e, t, a) => {
      a.d(t, { NB: () => l, no: () => c, oW: () => r, vR: () => i, vx: () => o, zv: () => s });
      var n = a(4225);
      let o = {
        confirmadas: !0,
        dias: 7,
        sello: `7 d\xedas de devoluci\xf3n \xb7 sin preguntas`,
        promesa: `Pru\xe9balo: si no te convence en 7 d\xedas, te devolvemos el dinero.`,
        mensual: `Si no te convence en 7 d\xedas, te devolvemos el 100 %. Despu\xe9s, cancela cuando quieras.`,
        pase: `Si no te convence en 7 d\xedas, te devolvemos el 100 %, sin preguntas.`,
        diasDevolucionPase: 7,
      };
      (n.sd.pase.eur, n.sd.mensual.eur);
      let r = {
          activo: !0,
          codigo: 'PISITO50',
          pct: 50,
          promoId: 'promo_1UZ7MG4DPXhA6vxWCQlcZV79',
        },
        i = (e) => (r.activo ? Math.round(e * (100 - r.pct)) / 100 : e),
        s = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        c = s(i(n.sd.mensual.eur)),
        l = r.activo ? `Desbloquear \xb7 −${r.pct} %: desde ${c}` : `Desbloquear \xb7 desde ${c}`;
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
      a.d(t, {
        A7: () => l,
        B$: () => d,
        EP: () => u,
        Gm: () => c,
        IX: () => g,
        OF: () => p,
        cu: () => f,
        sd: () => n,
        zE: () => m,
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
        o = 'pl_plan',
        r = 'pl_analisis_usados';
      function i(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function s(e, t) {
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
        s(o, e);
      }
      function p() {
        try {
          localStorage.removeItem(o);
        } catch {}
      }
      let d = 'pl-acceso';
      async function m() {
        try {
          let e = await fetch('/api/acceso', { cache: 'no-store' });
          if (!e.ok) return null;
          let t = await e.json();
          return (
            t.entrado && (t.activo && t.plan ? u(t.plan) : p(), window.dispatchEvent(new Event(d))),
            t
          );
        } catch {
          return null;
        }
      }
      function h() {
        return Number(i(r) ?? '0') || 0;
      }
      function f() {
        s(r, String(h() + 1));
      }
      function g() {
        return !0;
      }
    },
    5857: (e, t, a) => {
      a.d(t, { Z: () => s, j: () => c });
      var n = a(6380);
      let o = [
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
      var r = a(9573);
      let i = new Set();
      function s(e, t = '') {
        if ((0, n.Y)() || location.pathname.startsWith('/panel')) return;
        let a = e + t;
        if (!i.has(a)) {
          i.add(a);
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
                  for (let [e, t] of o) if (e.test(n)) return t;
                  return n.slice(0, 60);
                })(document.referrer, (0, r.D2)()?.source),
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
        s('visita');
      }
    },
    6380: (e, t, a) => {
      a.d(t, { Y: () => o });
      let n = 'pc-interno';
      function o() {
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
      (a.r(t), a.d(t, { CheckoutLink: () => c }));
      var n = a(5155),
        o = a(2115),
        r = a(6380),
        i = a(5857),
        s = a(9573);
      function c({
        plan: e,
        className: t = 'btn btn-primary',
        children: a,
        origen: c,
        tabIndex: l,
      }) {
        let [u, p] = (0, o.useState)(!1),
          d = new URLSearchParams({ plan: e });
        c && d.set('o', c);
        let m = `/api/checkout?${d}`;
        async function h(t) {
          if (
            !t.metaKey &&
            !t.ctrlKey &&
            !t.shiftKey &&
            0 === t.button &&
            (t.preventDefault(), !u)
          ) {
            (p(!0), (0, i.Z)('clic_pago', e + (c ?? '')));
            try {
              let t = await fetch('/api/checkout', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    plan: e,
                    prueba: (0, r.Y)(),
                    origen: c,
                    utm: (0, s.D2)(),
                  }),
                }),
                a = await t.json().catch(() => ({}));
              window.location.assign(a.url ?? m);
            } catch {
              window.location.assign(m);
            }
          }
        }
        return (
          (0, o.useEffect)(() => {
            let e = () => p(!1);
            return (
              window.addEventListener('pageshow', e),
              () => window.removeEventListener('pageshow', e)
            );
          }, []),
          (0, n.jsx)('a', {
            href: m,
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
    7928: (e, t, a) => {
      a.d(t, { CompartirPareja: () => c });
      var n = a(5155),
        o = a(2115),
        r = a(9977),
        i = a(8913),
        s = a(9463);
      function c({ estado: e, inf: t, className: a = 'btn btn-primary pc-share-partner' }) {
        let [c, l] = (0, o.useState)(!1);
        async function u() {
          let a = `${window.location.origin}/i/${(0, s.f$)({ piso: e.piso, comprador: { ahorro: null, ingresosNetos: null, tipoInteres: e.comprador.tipoInteres, zonaM2: e.comprador.zonaM2 } })}`,
            n = (function (e) {
              let t = e.precio - e.oferta.inicial;
              return t > 0
                ? `Mira: podemos ofrecer ${(0, i.Fb)(t)} menos por este piso. Te paso el informe:`
                : `Mira el informe de este piso de ${(0, i.Fb)(e.precio)} antes de decidir:`;
            })(t);
          try {
            if (navigator.share)
              return await navigator.share({
                title: `Informe \xb7 ${i.FB.nombre}`,
                text: n,
                url: a,
              });
          } catch (e) {
            if (e?.name === 'AbortError') return;
          }
          try {
            (await navigator.clipboard.writeText(`${n} ${a}`),
              l(!0),
              setTimeout(() => l(!1), 2500));
          } catch {
            window.prompt('Copia el enlace:', a);
          }
        }
        return (0, n.jsxs)('button', {
          type: 'button',
          className: a,
          onClick: u,
          children: [
            (0, n.jsx)(r.I, { name: c ? 'check' : 'heart', size: 18 }),
            ' ',
            c ? 'Enlace copiado' : 'Compartir con tu pareja',
          ],
        });
      }
      (0, a(7089).U)('');
    },
    9573: (e, t, a) => {
      a.d(t, { D2: () => s, ZX: () => l, lb: () => i, ru: () => c, tR: () => u });
      let n = 'pc-utm',
        o = 'pc-pendiente',
        r = (e) => (e && /^[\w-]{1,40}$/.test(e) ? e.toLowerCase() : null);
      function i() {
        try {
          let e = new URLSearchParams(location.search),
            t = r(e.get('utm_source'));
          if (!t || s()) return;
          localStorage.setItem(
            n,
            JSON.stringify({ source: t, campaign: r(e.get('utm_campaign')), t: Date.now() }),
          );
        } catch {}
      }
      function s() {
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
          localStorage.setItem(o, e);
        } catch {}
      }
      function l() {
        try {
          let e = localStorage.getItem(o);
          return e && e.startsWith('/analizar?d=') ? e : null;
        } catch {
          return null;
        }
      }
      function u() {
        try {
          localStorage.removeItem(o);
        } catch {}
      }
    },
  },
]);
