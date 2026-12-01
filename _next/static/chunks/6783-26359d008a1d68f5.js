(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6783],
  {
    288: (e, a, s) => {
      'use strict';
      s.d(a, { ComprobadorPrecio: () => m });
      var r = s(5155),
        o = s(2115),
        n = s(2619),
        i = s.n(n),
        t = s(8033),
        l = s(6518),
        c = s(8913);
      let d = (e) => Math.round(e).toLocaleString('es-ES', { useGrouping: 'always' }),
        u = (e) =>
          Number(
            e
              .replace(/\./g, '')
              .replace(',', '.')
              .replace(/[^\d.]/g, ''),
          ) || 0;
      function m({ ciudad: e = '', origen: a }) {
        let s = (0, o.useId)(),
          [n, m] = (0, o.useState)(e),
          [p, h] = (0, o.useState)(''),
          [v, b] = (0, o.useState)(''),
          f = n.trim().length >= 3 ? (0, t.fg)(n) : null,
          x = u(p),
          g = u(v),
          j = f && x >= 2e4 && g >= 15,
          N = j ? x / g : 0,
          E = j ? N / f.eurM2 - 1 : 0,
          M = j
            ? E <= -0.05
              ? {
                  t: 'Por debajo de lo que tasan los bancos',
                  cls: 'ok',
                  d: 'Buena se\xf1al, pero mira por qu\xe9: estado, planta, reformas pendientes o cargas.',
                }
              : E <= 0.03
                ? {
                    t: 'En la media de lo que tasan los bancos',
                    cls: 'ok',
                    d: 'Precio razonable para la ciudad. La negociaci\xf3n depender\xe1 de los defectos del piso.',
                  }
                : E <= 0.15
                  ? {
                      t: 'Por encima de lo que tasan los bancos',
                      cls: 'ambar',
                      d: 'Hay margen para ofrecer menos si no hay nada que justifique la diferencia.',
                    }
                  : {
                      t: 'Muy por encima de lo que tasan los bancos',
                      cls: 'rojo',
                      d: 'Cuidado: el banco podr\xeda tasarlo por debajo y tendr\xedas que poner la diferencia de tu bolsillo.',
                    }
            : null,
          y = j ? 100 * Math.round((x - f.eurM2 * g) / 100) : 0;
        return (0, r.jsxs)('form', {
          className: 'card card-shadow comprobador',
          onSubmit: (e) => e.preventDefault(),
          'aria-labelledby': `${s}-t`,
          'data-seo-plantilla': '',
          children: [
            (0, r.jsx)('p', {
              id: `${s}-t`,
              className: 'comprobador-t',
              children: '\xbfEst\xe1 caro? Compru\xe9balo gratis',
            }),
            (0, r.jsxs)('div', {
              className: 'comprobador-campos',
              children: [
                (0, r.jsxs)('div', {
                  className: 'field',
                  children: [
                    (0, r.jsx)('label', { htmlFor: `${s}-mun`, children: 'Ciudad' }),
                    (0, r.jsx)('input', {
                      id: `${s}-mun`,
                      className: 'input',
                      list: `${s}-lista`,
                      value: n,
                      onChange: (e) => m(e.target.value),
                      placeholder: 'Valencia',
                      autoComplete: 'off',
                    }),
                    (0, r.jsx)('datalist', {
                      id: `${s}-lista`,
                      children: l.rx.map((e) => (0, r.jsx)('option', { value: e }, e)),
                    }),
                  ],
                }),
                (0, r.jsxs)('div', {
                  className: 'field',
                  children: [
                    (0, r.jsx)('label', {
                      htmlFor: `${s}-precio`,
                      children: 'Precio del anuncio (€)',
                    }),
                    (0, r.jsx)('input', {
                      id: `${s}-precio`,
                      className: 'input',
                      inputMode: 'numeric',
                      value: p,
                      onChange: (e) => h(e.target.value),
                      placeholder: '210.000',
                    }),
                  ],
                }),
                (0, r.jsxs)('div', {
                  className: 'field',
                  children: [
                    (0, r.jsx)('label', { htmlFor: `${s}-m2`, children: 'Metros construidos' }),
                    (0, r.jsx)('input', {
                      id: `${s}-m2`,
                      className: 'input',
                      inputMode: 'numeric',
                      value: v,
                      onChange: (e) => b(e.target.value),
                      placeholder: '80',
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)('div', {
              'aria-live': 'polite',
              className: 'comprobador-res',
              children: [
                n.trim().length >= 3 &&
                  !f &&
                  (0, r.jsx)('p', {
                    className: 'small',
                    children:
                      'No tenemos dato oficial de ese municipio (el Ministerio solo publica los de m\xe1s de 25.000 habitantes). El informe lo compara con la zona igualmente.',
                  }),
                j &&
                  M &&
                  (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)('p', { className: `comprobador-v ${M.cls}`, children: M.t }),
                      (0, r.jsxs)('p', {
                        className: 'comprobador-cifras',
                        children: [
                          'Anuncio: ',
                          (0, r.jsxs)('b', { children: [d(N), ' €/m\xb2'] }),
                          ' \xb7 Tasan los bancos en ',
                          f.municipio.split('/')[0],
                          ': ',
                          (0, r.jsxs)('b', { children: [d(f.eurM2), ' €/m\xb2'] }),
                          ' (',
                          E > 0 ? '+' : '',
                          Math.round(100 * E),
                          ' %)',
                        ],
                      }),
                      (0, r.jsxs)('p', {
                        className: 'small',
                        children: [
                          M.d,
                          y > 0 ? ` La diferencia es de ${(0, c.Fb)(y)} sobre ${d(g)} m\xb2.` : '',
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: 'comprobador-mas',
                        children: [
                          (0, r.jsxs)('p', {
                            children: [
                              (0, r.jsx)('b', {
                                children: 'Lo que esta comprobaci\xf3n no te dice:',
                              }),
                              ' cu\xe1nto ofrecer exactamente, qu\xe9 defectos del anuncio restan valor y cu\xe1nto te cuesta de verdad con impuestos y gastos. Eso es el informe completo.',
                            ],
                          }),
                          (0, r.jsx)(i(), {
                            href: '/academia',
                            className: 'btn btn-primary',
                            'data-origen': `${a}-comprobador`,
                            children: 'Ver cu\xe1nto ofrecer por este piso',
                          }),
                        ],
                      }),
                    ],
                  }),
                !j &&
                  (0, r.jsxs)('p', {
                    className: 'small muted',
                    children: [
                      'Valor tasado medio de vivienda libre del Ministerio de Vivienda (',
                      f?.periodo ?? '\xfaltimo trimestre',
                      '). No guardamos lo que escribes.',
                    ],
                  }),
              ],
            }),
          ],
        });
      }
    },
    3956: (e, a, s) => {
      'use strict';
      s.d(a, { NB: () => c, no: () => l, oW: () => n, vR: () => i, vx: () => o, zv: () => t });
      var r = s(4225);
      let o = {
        confirmadas: !0,
        dias: 7,
        sello: `7 d\xedas de devoluci\xf3n \xb7 sin preguntas`,
        promesa: `Pru\xe9balo: si no te convence en 7 d\xedas, te devolvemos el dinero.`,
        mensual: `Si no te convence en 7 d\xedas, te devolvemos el 100 %. Despu\xe9s, cancela cuando quieras.`,
        pase: `Si no te convence en 7 d\xedas, te devolvemos el 100 %, sin preguntas.`,
        diasDevolucionPase: 7,
      };
      (r.sd.pase.eur, r.sd.mensual.eur);
      let n = {
          activo: !0,
          codigo: 'PISITO50',
          pct: 50,
          promoId: 'promo_1UZ7MG4DPXhA6vxWCQlcZV79',
        },
        i = (e) => (n.activo ? Math.round(e * (100 - n.pct)) / 100 : e),
        t = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        l = t(i(r.sd.mensual.eur)),
        c = n.activo ? `Desbloquear \xb7 −${n.pct} %: desde ${l}` : `Desbloquear \xb7 desde ${l}`;
      (r.sd.mensual.nombre,
        r.sd.mensual.eur,
        r.sd.mensual.etiqueta,
        r.sd.pase.nombre,
        r.sd.pase.eur,
        r.sd.pase.dias,
        r.sd.pase.eur,
        r.sd.pase.eur,
        r.sd.pase.dias,
        r.sd.pase.porMes,
        r.Gm.eur,
        r.sd.mensual.eur);
    },
    4225: (e, a, s) => {
      'use strict';
      s.d(a, {
        A7: () => c,
        B$: () => m,
        EP: () => d,
        Gm: () => l,
        IX: () => b,
        OF: () => u,
        cu: () => v,
        sd: () => r,
        zE: () => p,
      });
      let r = {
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
        n = 'pl_analisis_usados';
      function i(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function t(e, a) {
        try {
          localStorage.setItem(e, a);
        } catch {}
      }
      let l = {
        eur: 3 * r.mensual.eur - r.pase.eur,
        pct: Math.round((1 - r.pase.eur / (3 * r.mensual.eur)) * 100),
      };
      function c() {
        return 'mensual';
      }
      function d(e) {
        t(o, e);
      }
      function u() {
        try {
          localStorage.removeItem(o);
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
        return Number(i(n) ?? '0') || 0;
      }
      function v() {
        t(n, String(h() + 1));
      }
      function b() {
        return !0;
      }
    },
    4487: (e, a, s) => {
      'use strict';
      s.d(a, { StickyCta: () => t });
      var r = s(5155),
        o = s(2115),
        n = s(4225),
        i = s(3956);
      function t({
        ocultarEn: e = ['planes', 'cta-final'],
        titulo: a = i.oW.activo ? `Empieza por ${i.no}` : `Desde ${n.sd.pase.porMes} €/mes`,
        sub: s = i.oW.activo
          ? `−${i.oW.pct} % de bienvenida aplicado`
          : `${i.vx.dias} d\xedas de devoluci\xf3n`,
        cta: t = 'Empezar ahora',
        origen: l = 'sticky',
        href: c = '#pagar',
      }) {
        let [d, u] = (0, o.useState)(!1),
          m = e.join(',');
        return (
          (0, o.useEffect)(() => {
            let e = new Set(),
              a = m
                .split(',')
                .map((e) => document.getElementById(e))
                .filter(Boolean),
              s = new IntersectionObserver((a) => {
                (a.forEach((a) => (a.isIntersecting ? e.add(a.target.id) : e.delete(a.target.id))),
                  r());
              });
            function r() {
              u(window.scrollY > 560 && 0 === e.size);
            }
            return (
              a.forEach((e) => s.observe(e)),
              r(),
              window.addEventListener('scroll', r, { passive: !0 }),
              () => {
                (window.removeEventListener('scroll', r), s.disconnect());
              }
            );
          }, [m]),
          (0, r.jsxs)('div', {
            className: `lp-sticky${d ? ' show' : ''}`,
            'aria-hidden': !d,
            children: [
              (0, r.jsxs)('div', {
                className: 'lp-sticky-txt',
                children: [(0, r.jsx)('b', { children: a }), (0, r.jsx)('span', { children: s })],
              }),
              (0, r.jsx)('a', {
                href: c,
                className: 'btn btn-primary',
                tabIndex: d ? 0 : -1,
                'data-origen': l,
                children: t,
              }),
            ],
          })
        );
      }
    },
    6518: (e, a, s) => {
      'use strict';
      s.d(a, { JS: () => o, Tt: () => t, cg: () => i, rx: () => c, zi: () => l });
      var r = s(8033);
      let o = (e) => e.municipio.split('/')[0],
        n = r.Z_.reduce((e, a) => e + (a.tasaciones ?? 0), 0),
        i = Math.round(r.Z_.reduce((e, a) => e + a.eurM2 * (a.tasaciones ?? 0), 0) / n);
      function t(e) {
        return r.Z_.filter((a) => a.provincia === e.provincia && a.municipio !== e.municipio)
          .map((a) => ({ z: a, pct: a.eurM2 / e.eurM2 - 1 }))
          .sort((e, a) => e.z.eurM2 - a.z.eurM2);
      }
      function l(e) {
        return e.trim().length >= 3 ? (0, r.fg)(e) : null;
      }
      let c = r.Z_.map(o).sort((e, a) => e.localeCompare(a, 'es'));
    },
    6783: (e, a, s) => {
      (Promise.resolve().then(s.bind(s, 4487)),
        Promise.resolve().then(s.bind(s, 288)),
        Promise.resolve().then(s.t.bind(s, 2619, 23)));
    },
    8913: (e, a, s) => {
      'use strict';
      s.d(a, { FB: () => o, Fb: () => n });
      var r = s(5704);
      let o = {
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
      r.env.NEXT_PUBLIC_SITE_URL ??
        (r.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${r.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      let n = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
  },
]);
