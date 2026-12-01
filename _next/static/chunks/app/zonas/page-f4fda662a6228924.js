(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5062],
  {
    63: (e, a, s) => {
      'use strict';
      var i = s(7260);
      (s.o(i, 'useParams') &&
        s.d(a, {
          useParams: function () {
            return i.useParams;
          },
        }),
        s.o(i, 'usePathname') &&
          s.d(a, {
            usePathname: function () {
              return i.usePathname;
            },
          }),
        s.o(i, 'useRouter') &&
          s.d(a, {
            useRouter: function () {
              return i.useRouter;
            },
          }),
        s.o(i, 'useSearchParams') &&
          s.d(a, {
            useSearchParams: function () {
              return i.useSearchParams;
            },
          }));
    },
    192: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 4836));
    },
    4836: (e, a, s) => {
      'use strict';
      s.d(a, { Zonas: () => x });
      var i = s(5155),
        n = s(2115),
        r = s(2619),
        l = s.n(r),
        c = s(9977),
        t = s(5690),
        o = s(6518),
        u = s(9448),
        d = s(9463),
        m = s(8913);
      let p = 'pl_zona',
        h = (e) => Math.round(e).toLocaleString('es-ES', { useGrouping: 'always' });
      function x() {
        let [e, a] = (0, n.useState)(''),
          [s, r] = (0, n.useState)([]);
        (0, n.useEffect)(() => {
          let e = (0, d.p0)();
          r(e);
          let s = '';
          try {
            s = localStorage.getItem(p) ?? '';
          } catch {}
          (s || (s = e.find((e) => e.piso.municipio)?.piso.municipio ?? ''), a(s));
        }, []);
        let x = (0, n.useMemo)(() => (0, o.zi)(e), [e]);
        (0, n.useEffect)(() => {
          if (x)
            try {
              localStorage.setItem(p, (0, o.JS)(x));
            } catch {}
        }, [x]);
        let j = (0, n.useMemo)(() => (x ? (0, o.Tt)(x) : []), [x]),
          b = (0, n.useMemo)(
            () => [...new Set(s.map((e) => e.piso.municipio).filter(Boolean))].slice(0, 4),
            [s],
          ),
          f = (0, n.useMemo)(
            () =>
              x
                ? s.filter(
                    (e) =>
                      e.piso.municipio && (0, o.zi)(e.piso.municipio)?.municipio === x.municipio,
                  )
                : [],
            [s, x],
          ),
          v = x ? Math.round((x.eurM2 / o.cg - 1) * 100) : 0,
          N = Math.max(x?.eurM2 ?? 0, ...j.map((e) => e.z.eurM2));
        return (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(t.D, {}),
            (0, i.jsx)('section', {
              className: 'section zn',
              children: (0, i.jsxs)('div', {
                className: 'container narrow',
                children: [
                  (0, i.jsx)('h1', { className: 'mc-h1', children: 'Precios por zona' }),
                  (0, i.jsx)('p', {
                    className: 'muted',
                    children:
                      'Lo que tasan los bancos por m\xb2 en cada ciudad: el dato que no sale en los anuncios.',
                  }),
                  (0, i.jsx)('label', {
                    htmlFor: 'zn-q',
                    className: 'entrada-label',
                    style: { marginTop: 16 },
                    children: 'Ciudad',
                  }),
                  (0, i.jsxs)('div', {
                    className: 'zn-in',
                    children: [
                      (0, i.jsx)(c.I, { name: 'search', size: 18 }),
                      (0, i.jsx)('input', {
                        id: 'zn-q',
                        className: 'input',
                        list: 'zn-l',
                        value: e,
                        onChange: (e) => a(e.target.value),
                        placeholder: 'Escribe tu ciudad',
                        autoComplete: 'off',
                      }),
                      (0, i.jsx)('datalist', {
                        id: 'zn-l',
                        children: o.rx.map((e) => (0, i.jsx)('option', { value: e }, e)),
                      }),
                    ],
                  }),
                  b.length > 0 &&
                    (0, i.jsx)('div', {
                      className: 'zn-rap',
                      children: b.map((e) =>
                        (0, i.jsx)(
                          'button',
                          { type: 'button', onClick: () => a(e), children: e },
                          e,
                        ),
                      ),
                    }),
                  x
                    ? (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsxs)('section', {
                            className: 'zn-res',
                            children: [
                              (0, i.jsxs)('p', {
                                className: 'zn-ciudad',
                                children: [
                                  (0, o.JS)(x),
                                  ' ',
                                  (0, i.jsx)('small', { children: x.provincia }),
                                ],
                              }),
                              (0, i.jsxs)('p', {
                                className: 'zn-valor',
                                children: [
                                  (0, i.jsxs)('b', { children: [h(x.eurM2), ' €/m\xb2'] }),
                                  ' lo que tasan los bancos',
                                ],
                              }),
                              (0, i.jsxs)('ul', {
                                className: 'zn-datos',
                                children: [
                                  (0, i.jsxs)('li', {
                                    children: [
                                      (0, i.jsxs)('span', { children: ['Piso de ', 80, ' m\xb2'] }),
                                      (0, i.jsxs)('b', {
                                        children: [
                                          '~',
                                          (0, m.Fb)(1e3 * Math.round((80 * x.eurM2) / 1e3)),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, i.jsxs)('li', {
                                    children: [
                                      (0, i.jsxs)('span', {
                                        children: ['Media de Espa\xf1a: ', h(o.cg), ' €/m\xb2'],
                                      }),
                                      (0, i.jsxs)('b', {
                                        className: v > 0 ? 'caro' : 'barato',
                                        children: [v > 0 ? '+' : '', v, ' %'],
                                      }),
                                    ],
                                  }),
                                  x.tasaciones
                                    ? (0, i.jsxs)('li', {
                                        children: [
                                          (0, i.jsx)('span', {
                                            children: 'Tasaciones en el trimestre',
                                          }),
                                          (0, i.jsx)('b', { children: h(x.tasaciones) }),
                                        ],
                                      })
                                    : null,
                                ],
                              }),
                              (0, i.jsxs)('p', {
                                className: 'zn-uso',
                                children: [
                                  (0, i.jsx)(c.I, { name: 'info', size: 14 }),
                                  ' Si un anuncio pide bastante m\xe1s por m\xb2, tienes un argumento para negociar. Si pide menos, mira bien por qu\xe9.',
                                ],
                              }),
                            ],
                          }),
                          f.length > 0 &&
                            (0, i.jsxs)('section', {
                              className: 'fi-card',
                              children: [
                                (0, i.jsxs)('h2', { children: ['Tus pisos en ', (0, o.JS)(x)] }),
                                (0, i.jsx)('ul', {
                                  className: 'zn-mis',
                                  children: f.map((e) => {
                                    let a = (0, d.qs)(e),
                                      s = a?.precioM2,
                                      n = s ? Math.round((s / x.eurM2 - 1) * 100) : null;
                                    return (0, i.jsx)(
                                      'li',
                                      {
                                        children: (0, i.jsxs)(l(), {
                                          href: `/mis-pisos/piso?id=${e.id}`,
                                          children: [
                                            (0, i.jsx)('span', { children: e.titulo }),
                                            s &&
                                              (0, i.jsxs)('b', {
                                                className: n > 3 ? 'caro' : 'barato',
                                                children: [
                                                  h(s),
                                                  ' €/m\xb2 \xb7 ',
                                                  n > 0 ? '+' : '',
                                                  n,
                                                  ' %',
                                                ],
                                              }),
                                          ],
                                        }),
                                      },
                                      e.id,
                                    );
                                  }),
                                }),
                              ],
                            }),
                          j.length > 0 &&
                            (0, i.jsxs)('section', {
                              className: 'fi-card',
                              children: [
                                (0, i.jsxs)('h2', {
                                  children: ['Otras ciudades de ', x.provincia],
                                }),
                                (0, i.jsx)('p', {
                                  className: 'small muted',
                                  style: { margin: 0 },
                                  children:
                                    'Tu \xabzona B\xbb: si te cuadra el trayecto, aqu\xed tu dinero llega m\xe1s lejos.',
                                }),
                                (0, i.jsx)('ul', {
                                  className: 'zn-alt',
                                  children: [{ z: x, pct: 0 }, ...j]
                                    .sort((e, a) => e.z.eurM2 - a.z.eurM2)
                                    .map((e) => {
                                      let s = e.z.municipio === x.municipio;
                                      return (0, i.jsx)(
                                        'li',
                                        {
                                          className: s ? 'yo' : '',
                                          children: (0, i.jsxs)('button', {
                                            type: 'button',
                                            onClick: () => a((0, o.JS)(e.z)),
                                            disabled: s,
                                            children: [
                                              (0, i.jsx)('span', {
                                                className: 'zn-alt-n',
                                                children: (0, o.JS)(e.z),
                                              }),
                                              (0, i.jsx)('span', {
                                                className: 'pref-bar',
                                                children: (0, i.jsx)('i', {
                                                  className: s ? 'ref' : '',
                                                  style: { width: `${(e.z.eurM2 / N) * 100}%` },
                                                }),
                                              }),
                                              (0, i.jsx)('b', { children: h(e.z.eurM2) }),
                                              (0, i.jsx)('small', {
                                                className: s ? '' : e.pct < 0 ? 'barato' : 'caro',
                                                children: s
                                                  ? 't\xfa'
                                                  : `${e.pct > 0 ? '+' : ''}${Math.round(100 * e.pct)} %`,
                                              }),
                                            ],
                                          }),
                                        },
                                        e.z.municipio,
                                      );
                                    }),
                                }),
                              ],
                            }),
                        ],
                      })
                    : e.trim().length >= 3
                      ? (0, i.jsx)('p', {
                          className: 'muted',
                          style: { marginTop: 14 },
                          children:
                            'No tenemos esa ciudad: la estad\xedstica oficial solo publica municipios de m\xe1s de 25.000 habitantes. Prueba con la ciudad grande m\xe1s cercana.',
                        })
                      : null,
                  (0, i.jsxs)('p', {
                    className: 'xsmall muted',
                    style: { marginTop: 18 },
                    children: [
                      'Fuente: Ministerio de Vivienda y Agenda Urbana, valor tasado medio de vivienda libre, ',
                      u.k3,
                      '. Es una media de la ciudad: cada barrio y cada piso son distintos.',
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
    },
    5690: (e, a, s) => {
      'use strict';
      s.d(a, { D: () => m, y: () => d });
      var i = s(5155),
        n = s(2115),
        r = s(2619),
        l = s.n(r),
        c = s(63),
        t = s(9977),
        o = s(9463);
      let u = [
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
      function d() {
        let [e, a] = (0, n.useState)(null);
        return (
          (0, n.useEffect)(() => {
            let e = () => a((0, o.p0)().length);
            return (
              e(),
              window.addEventListener(o.vl, e),
              window.addEventListener('storage', e),
              () => {
                (window.removeEventListener(o.vl, e), window.removeEventListener('storage', e));
              }
            );
          }, []),
          e
        );
      }
      function m() {
        let e = (0, c.usePathname)(),
          a = d();
        return (0, i.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, i.jsx)('div', {
            className: 'container app-nav-inner',
            children: u.map((s) => {
              let n = [s.href, ...(s.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, i.jsxs)(
                l(),
                {
                  href: s.href,
                  className: `app-nav-item${n ? ' on' : ''}`,
                  'aria-current': n ? 'page' : void 0,
                  children: [
                    (0, i.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, i.jsx)(t.I, { name: s.icon, size: 22 }),
                        '/mis-pisos' === s.href && a
                          ? (0, i.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${a} guardados`,
                              children: a,
                            })
                          : null,
                      ],
                    }),
                    (0, i.jsx)('span', { className: 'app-nav-l desk-only', children: s.label }),
                    (0, i.jsx)('span', { className: 'app-nav-l mob-only', children: s.corto }),
                  ],
                },
                s.href,
              );
            }),
          }),
        });
      }
    },
    6518: (e, a, s) => {
      'use strict';
      s.d(a, { JS: () => n, Tt: () => c, cg: () => l, rx: () => o, zi: () => t });
      var i = s(8033);
      let n = (e) => e.municipio.split('/')[0],
        r = i.Z_.reduce((e, a) => e + (a.tasaciones ?? 0), 0),
        l = Math.round(i.Z_.reduce((e, a) => e + a.eurM2 * (a.tasaciones ?? 0), 0) / r);
      function c(e) {
        return i.Z_.filter((a) => a.provincia === e.provincia && a.municipio !== e.municipio)
          .map((a) => ({ z: a, pct: a.eurM2 / e.eurM2 - 1 }))
          .sort((e, a) => e.z.eurM2 - a.z.eurM2);
      }
      function t(e) {
        return e.trim().length >= 3 ? (0, i.fg)(e) : null;
      }
      let o = i.Z_.map(n).sort((e, a) => e.localeCompare(a, 'es'));
    },
    8913: (e, a, s) => {
      'use strict';
      s.d(a, { FB: () => n, Fb: () => r });
      var i = s(5704);
      let n = {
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
      i.env.NEXT_PUBLIC_SITE_URL ??
        (i.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${i.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      let r = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 8441, 4197, 7358], () => e((e.s = 192))), (_N_E = e.O()));
  },
]);
