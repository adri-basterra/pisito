(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8479],
  {
    1530: (e, a, s) => {
      'use strict';
      s.d(a, { CalculadoraItp: () => d });
      var n = s(5155),
        t = s(2115),
        r = s(2619),
        i = s.n(r),
        l = s(9646),
        o = s(8913),
        c = s(7582);
      function d({ inicial: e = 'madrid' }) {
        let [a, s] = (0, t.useState)(e),
          [r, d] = (0, t.useState)('200000'),
          [u, m] = (0, t.useState)(!1),
          p = Math.max(0, Number(r.replace(/\D/g, '')) || 0),
          h = (0, l.g6)(a, p, u ? { menor35: !0 } : null),
          v = l.VG.find((e) => e.id === a)?.nombre ?? '';
        return (0, n.jsxs)('form', {
          className: 'card card-shadow itp-calc',
          onSubmit: (e) => e.preventDefault(),
          'aria-labelledby': 'itp-calc-t',
          children: [
            (0, n.jsx)('h2', {
              id: 'itp-calc-t',
              style: { margin: 0, fontSize: '1.25rem' },
              children: 'Calcula tu ITP',
            }),
            (0, n.jsxs)('div', {
              className: 'field',
              children: [
                (0, n.jsx)('label', { htmlFor: 'itp-ccaa', children: 'Comunidad aut\xf3noma' }),
                (0, n.jsx)('select', {
                  id: 'itp-ccaa',
                  className: 'input',
                  value: a,
                  onChange: (e) => s(e.target.value),
                  children: l.VG.map((e) =>
                    (0, n.jsx)('option', { value: e.id, children: e.nombre }, e.id),
                  ),
                }),
              ],
            }),
            (0, n.jsxs)('div', {
              className: 'field',
              children: [
                (0, n.jsx)('label', { htmlFor: 'itp-precio', children: 'Precio del piso (€)' }),
                (0, n.jsx)('input', {
                  id: 'itp-precio',
                  className: 'input',
                  inputMode: 'numeric',
                  value: r,
                  onChange: (e) => d(e.target.value),
                }),
              ],
            }),
            (0, n.jsxs)('label', {
              className: 'check',
              htmlFor: 'itp-joven',
              children: [
                (0, n.jsx)('input', {
                  id: 'itp-joven',
                  type: 'checkbox',
                  checked: u,
                  onChange: (e) => m(e.target.checked),
                }),
                ' Tengo menos de 35 a\xf1os y ser\xe1 mi vivienda habitual',
              ],
            }),
            (0, n.jsxs)('div', {
              'aria-live': 'polite',
              children: [
                (0, n.jsxs)('p', {
                  className: 'small muted',
                  style: { margin: 0 },
                  children: ['ITP en ', v, ' (', (100 * h.tipo).toLocaleString('es-ES'), ' %)'],
                }),
                (0, n.jsx)('p', {
                  className: 'itp-calc-res',
                  style: { margin: '4px 0' },
                  children: (0, o.Fb)(Math.round(p * h.tipo)),
                }),
                h.reduccion &&
                  (0, n.jsxs)('p', {
                    className: 'small',
                    style: { margin: 0 },
                    children: [
                      'Con rebaja: ',
                      h.reduccion.requisitos,
                      ' (',
                      h.reduccion.articulo,
                      ')',
                    ],
                  }),
                h.descartada &&
                  (0, n.jsxs)('p', {
                    className: 'small',
                    style: { margin: 0 },
                    children: ['Sin rebaja: ', h.descartada.motivo],
                  }),
                u &&
                  !h.reduccion &&
                  !h.descartada &&
                  h.pendiente &&
                  (0, n.jsx)('p', {
                    className: 'small',
                    style: { margin: 0 },
                    children:
                      'A\xfan no hemos verificado en el BOE las rebajas de esta comunidad: usamos el tipo general.',
                  }),
                h.fuente &&
                  (0, n.jsxs)('p', {
                    className: 'xsmall muted',
                    style: { margin: '6px 0 0' },
                    children: [
                      'Fuente: ',
                      (0, n.jsx)('a', {
                        href: h.fuente.url,
                        rel: 'noopener',
                        children: h.fuente.norma,
                      }),
                    ],
                  }),
              ],
            }),
            p >= 3e4 &&
              (() => {
                let e = (function (e, a, s = 0.05, n = 0.03, t = 30) {
                  let r = 100 * Math.round((e * s) / 100),
                    i = Math.round(r * a),
                    l = Math.round(r * (1 - c.NQ)),
                    o = Math.round((0, c.gy)(e * c.NQ, n, t) - (0, c.gy)((e - r) * c.NQ, n, t));
                  return {
                    precio: e,
                    rebaja: r,
                    itp: i,
                    entrada: l,
                    cuotaMes: o,
                    hoy: l + i,
                    total: r + i,
                  };
                })(p, h.tipo);
                return (0, n.jsxs)('div', {
                  className: 'itp-palanca',
                  children: [
                    (0, n.jsx)('p', {
                      className: 'itp-palanca-t',
                      children: 'El impuesto no se negocia. El precio, s\xed.',
                    }),
                    (0, n.jsxs)('p', {
                      children: [
                        'Si consigues bajar el precio un ',
                        Math.round(5),
                        ' % (',
                        (0, o.Fb)(e.rebaja),
                        '), pagas tambi\xe9n ',
                        (0, n.jsxs)('b', { children: [(0, o.Fb)(e.itp), ' menos de ITP'] }),
                        ': ',
                        (0, o.Fb)(e.total),
                        ' menos en total y ',
                        (0, o.Fb)(e.hoy),
                        ' menos que sacar de tus ahorros el d\xeda de la firma.',
                      ],
                    }),
                    (0, n.jsx)(i(), {
                      href: '/academia',
                      className: 'btn btn-primary',
                      'data-origen': 'itp-calculadora',
                      children: 'Analizar mi piso y ver cu\xe1nto ofrecer',
                    }),
                  ],
                });
              })(),
            (0, n.jsxs)('p', {
              className: 'small',
              style: { margin: 0 },
              children: [
                '\xbfY la entrada, la notar\xeda y la cuota? ',
                (0, n.jsx)(i(), { href: '/presupuesto', children: 'Calcula tu presupuesto real' }),
                '.',
              ],
            }),
          ],
        });
      }
    },
    3956: (e, a, s) => {
      'use strict';
      s.d(a, { NB: () => c, no: () => o, oW: () => r, vR: () => i, vx: () => t, zv: () => l });
      var n = s(4225);
      let t = {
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
        l = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        o = l(i(n.sd.mensual.eur)),
        c = r.activo ? `Desbloquear \xb7 −${r.pct} %: desde ${o}` : `Desbloquear \xb7 desde ${o}`;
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
    4225: (e, a, s) => {
      'use strict';
      s.d(a, {
        A7: () => c,
        B$: () => m,
        EP: () => d,
        Gm: () => o,
        IX: () => x,
        OF: () => u,
        cu: () => v,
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
        t = 'pl_plan',
        r = 'pl_analisis_usados';
      function i(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function l(e, a) {
        try {
          localStorage.setItem(e, a);
        } catch {}
      }
      let o = {
        eur: 3 * n.mensual.eur - n.pase.eur,
        pct: Math.round((1 - n.pase.eur / (3 * n.mensual.eur)) * 100),
      };
      function c() {
        return 'mensual';
      }
      function d(e) {
        l(t, e);
      }
      function u() {
        try {
          localStorage.removeItem(t);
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
      function h() {
        return Number(i(r) ?? '0') || 0;
      }
      function v() {
        l(r, String(h() + 1));
      }
      function x() {
        return !0;
      }
    },
    4487: (e, a, s) => {
      'use strict';
      s.d(a, { StickyCta: () => l });
      var n = s(5155),
        t = s(2115),
        r = s(4225),
        i = s(3956);
      function l({
        ocultarEn: e = ['planes', 'cta-final'],
        titulo: a = i.oW.activo ? `Empieza por ${i.no}` : `Desde ${r.sd.pase.porMes} €/mes`,
        sub: s = i.oW.activo
          ? `−${i.oW.pct} % de bienvenida aplicado`
          : `${i.vx.dias} d\xedas de devoluci\xf3n`,
        cta: l = 'Empezar ahora',
        origen: o = 'sticky',
        href: c = '#pagar',
      }) {
        let [d, u] = (0, t.useState)(!1),
          m = e.join(',');
        return (
          (0, t.useEffect)(() => {
            let e = new Set(),
              a = m
                .split(',')
                .map((e) => document.getElementById(e))
                .filter(Boolean),
              s = new IntersectionObserver((a) => {
                (a.forEach((a) => (a.isIntersecting ? e.add(a.target.id) : e.delete(a.target.id))),
                  n());
              });
            function n() {
              u(window.scrollY > 560 && 0 === e.size);
            }
            return (
              a.forEach((e) => s.observe(e)),
              n(),
              window.addEventListener('scroll', n, { passive: !0 }),
              () => {
                (window.removeEventListener('scroll', n), s.disconnect());
              }
            );
          }, [m]),
          (0, n.jsxs)('div', {
            className: `lp-sticky${d ? ' show' : ''}`,
            'aria-hidden': !d,
            children: [
              (0, n.jsxs)('div', {
                className: 'lp-sticky-txt',
                children: [(0, n.jsx)('b', { children: a }), (0, n.jsx)('span', { children: s })],
              }),
              (0, n.jsx)('a', {
                href: c,
                className: 'btn btn-primary',
                tabIndex: d ? 0 : -1,
                'data-origen': o,
                children: l,
              }),
            ],
          })
        );
      }
    },
    8479: (e, a, s) => {
      (Promise.resolve().then(s.bind(s, 4487)),
        Promise.resolve().then(s.bind(s, 1530)),
        Promise.resolve().then(s.t.bind(s, 2619, 23)));
    },
    8913: (e, a, s) => {
      'use strict';
      s.d(a, { FB: () => t, Fb: () => r });
      var n = s(5704);
      let t = {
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
      let r = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
  },
]);
