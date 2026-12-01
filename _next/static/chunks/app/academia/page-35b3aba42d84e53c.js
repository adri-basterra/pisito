(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [138],
  {
    788: (e, s, a) => {
      'use strict';
      a.d(s, { Academia: () => j });
      var n = a(5155),
        i = a(2115),
        c = a(2619),
        l = a.n(c),
        r = a(9977),
        d = a(5690),
        t = a(4225),
        o = a(8743),
        m = a(258),
        h = a(9672),
        x = a(3956);
      function j() {
        let [e, s] = (0, i.useState)(!1),
          [a, c] = (0, i.useState)(new Set());
        (0, i.useEffect)(() => {
          let e = () => {
            (s('gratis' !== (0, t.A7)()), c((0, o.hl)()));
          };
          return (
            e(),
            window.addEventListener(t.B$, e),
            window.addEventListener(m._G, e),
            () => {
              (window.removeEventListener(t.B$, e), window.removeEventListener(m._G, e));
            }
          );
        }, []);
        let j = Math.round((a.size / h._D.length) * 100);
        return (0, n.jsxs)(n.Fragment, {
          children: [
            (0, n.jsx)(d.D, {}),
            (0, n.jsx)('section', {
              className: 'section ac',
              children: (0, n.jsxs)('div', {
                className: 'container narrow',
                children: [
                  (0, n.jsx)('h1', { className: 'mc-h1', children: 'Academia' }),
                  (0, n.jsx)('p', {
                    className: 'muted',
                    children: 'Lo que saben los profesionales, en lecciones de 5 minutos.',
                  }),
                  (0, n.jsxs)('div', {
                    className: 'ac-prog',
                    children: [
                      (0, n.jsx)('div', {
                        className: 'mc-prog',
                        children: (0, n.jsx)('span', { style: { width: `${j}%` } }),
                      }),
                      (0, n.jsxs)('small', {
                        children: [a.size, ' de ', h._D.length, ' lecciones'],
                      }),
                    ],
                  }),
                  h.Ql.map((s, i) =>
                    (0, n.jsxs)(
                      'section',
                      {
                        className: 'ac-mod',
                        'aria-labelledby': `mod-${s.id}`,
                        children: [
                          (0, n.jsxs)('h2', {
                            id: `mod-${s.id}`,
                            children: [
                              (0, n.jsx)('span', {
                                className: 'ac-mod-ic',
                                children: (0, n.jsx)(r.I, { name: s.icon, size: 18 }),
                              }),
                              ' ',
                              i + 1,
                              '. ',
                              s.t,
                            ],
                          }),
                          (0, n.jsx)('ul', {
                            children: s.lecciones.map((s) => {
                              let i = e || h.m4.has(s.id),
                                c = a.has(s.id);
                              return (0, n.jsx)(
                                'li',
                                {
                                  children: (0, n.jsxs)(l(), {
                                    href: i ? `/academia/${s.id}` : '/academia',
                                    className: `ac-lec${c ? ' hecha' : ''}`,
                                    children: [
                                      (0, n.jsx)('span', {
                                        className: 'ac-lec-st',
                                        children: c
                                          ? (0, n.jsx)(r.I, { name: 'check', size: 16, stroke: 3 })
                                          : i
                                            ? (0, n.jsx)(r.I, { name: 'arrow', size: 16 })
                                            : (0, n.jsx)(r.I, { name: 'lock', size: 16 }),
                                      }),
                                      (0, n.jsxs)('span', {
                                        children: [
                                          (0, n.jsx)('b', { children: s.t }),
                                          (0, n.jsxs)('small', {
                                            children: [s.min, ' min \xb7 ', s.resumen],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                },
                                s.id,
                              );
                            }),
                          }),
                        ],
                      },
                      s.id,
                    ),
                  ),
                  !e &&
                    (0, n.jsxs)('div', {
                      className: 'mc-lock card card-shadow',
                      children: [
                        (0, n.jsx)(r.I, { name: 'lock', size: 22 }),
                        (0, n.jsxs)('h2', {
                          children: ['Desbloquea las ', h._D.length - h.m4.size, ' lecciones'],
                        }),
                        (0, n.jsxs)(l(), {
                          href: '/academia',
                          className: 'btn btn-lg btn-primary',
                          children: [x.NB, ' ', (0, n.jsx)(r.I, { name: 'arrow', size: 18 })],
                        }),
                      ],
                    }),
                  (0, n.jsx)('p', {
                    className: 'xsmall muted',
                    children:
                      'Contenido orientativo: la app orienta, no sustituye a un abogado, un tasador ni a tu banco.',
                  }),
                ],
              }),
            }),
          ],
        });
      }
    },
    3859: (e, s, a) => {
      Promise.resolve().then(a.bind(a, 788));
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 2360, 8441, 4197, 7358], () => e((e.s = 3859))),
      (_N_E = e.O()));
  },
]);
