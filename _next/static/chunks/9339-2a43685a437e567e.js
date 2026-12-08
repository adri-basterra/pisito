'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9339],
  {
    63: (e, a, s) => {
      var r = s(7260);
      (s.o(r, 'useParams') &&
        s.d(a, {
          useParams: function () {
            return r.useParams;
          },
        }),
        s.o(r, 'usePathname') &&
          s.d(a, {
            usePathname: function () {
              return r.usePathname;
            },
          }),
        s.o(r, 'useRouter') &&
          s.d(a, {
            useRouter: function () {
              return r.useRouter;
            },
          }),
        s.o(r, 'useSearchParams') &&
          s.d(a, {
            useSearchParams: function () {
              return r.useSearchParams;
            },
          }));
    },
    120: (e, a, s) => {
      s.d(a, { x: () => p });
      var r = s(5155),
        i = s(2115),
        o = s(9977);
      let n = {
        line: 'var(--ink)',
        soft: 'var(--surface-2)',
        ok: 'var(--brand)',
        bad: 'var(--red, #c0392b)',
        wall: '#efe9df',
      };
      function l({ tipo: e, children: a, pie: s }) {
        return (0, r.jsxs)('figure', {
          className: `ilus-p ${e}`,
          children: [
            (0, r.jsx)('svg', {
              viewBox: '0 0 120 90',
              role: 'img',
              'aria-label': `${'ok' === e ? 'Bien' : 'Ojo'}: ${s}`,
              children: a,
            }),
            (0, r.jsxs)('figcaption', {
              children: [(0, r.jsx)('b', { children: 'ok' === e ? 'Bien' : 'Ojo' }), ' ', s],
            }),
          ],
        });
      }
      let t = (0, r.jsx)('rect', {
          x: '1',
          y: '1',
          width: '118',
          height: '88',
          rx: '8',
          fill: n.wall,
        }),
        c = {
          cuadro: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '14',
                    y: '16',
                    width: '92',
                    height: '58',
                    rx: '5',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  (0, r.jsx)('rect', {
                    x: '22',
                    y: '30',
                    width: '22',
                    height: '30',
                    rx: '3',
                    fill: n.soft,
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('rect', {
                    x: '27',
                    y: '35',
                    width: '12',
                    height: '9',
                    rx: '2',
                    fill: n.ok,
                  }),
                  (0, r.jsx)('circle', {
                    cx: '33',
                    cy: '52',
                    r: '4',
                    fill: '#fff',
                    stroke: n.line,
                  }),
                  (0, r.jsx)('text', {
                    x: '33',
                    y: '54.5',
                    fontSize: '6',
                    textAnchor: 'middle',
                    fontWeight: '700',
                    fill: n.line,
                    children: 'T',
                  }),
                  [50, 63, 76, 89].map((e) =>
                    (0, r.jsxs)(
                      'g',
                      {
                        children: [
                          (0, r.jsx)('rect', {
                            x: e,
                            y: '30',
                            width: '10',
                            height: '30',
                            rx: '2',
                            fill: n.soft,
                            stroke: n.line,
                            strokeWidth: '1.5',
                          }),
                          (0, r.jsx)('rect', {
                            x: e + 2.5,
                            y: '36',
                            width: '5',
                            height: '9',
                            rx: '1',
                            fill: n.ok,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                ],
              }),
              'diferencial (bot\xf3n T) y autom\xe1ticos',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '24',
                    y: '16',
                    width: '72',
                    height: '58',
                    rx: '5',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  [44, 76].map((e) =>
                    (0, r.jsxs)(
                      'g',
                      {
                        children: [
                          (0, r.jsx)('circle', {
                            cx: e,
                            cy: '45',
                            r: '12',
                            fill: '#f4efe6',
                            stroke: n.line,
                            strokeWidth: '2',
                          }),
                          (0, r.jsx)('circle', {
                            cx: e,
                            cy: '45',
                            r: '5',
                            fill: n.bad,
                            opacity: '0.8',
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                ],
              }),
              'fusibles de rosca, sin diferencial',
            ],
          },
          enchufe: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '30',
                    y: '15',
                    width: '60',
                    height: '60',
                    rx: '10',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  (0, r.jsx)('circle', {
                    cx: '60',
                    cy: '45',
                    r: '21',
                    fill: n.soft,
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('circle', { cx: '51', cy: '45', r: '3.2', fill: n.line }),
                  (0, r.jsx)('circle', { cx: '69', cy: '45', r: '3.2', fill: n.line }),
                  (0, r.jsx)('rect', {
                    x: '55',
                    y: '23',
                    width: '10',
                    height: '5',
                    rx: '1',
                    fill: n.ok,
                  }),
                  (0, r.jsx)('rect', {
                    x: '55',
                    y: '62',
                    width: '10',
                    height: '5',
                    rx: '1',
                    fill: n.ok,
                  }),
                ],
              }),
              'con pesta\xf1as de toma de tierra',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '30',
                    y: '15',
                    width: '60',
                    height: '60',
                    rx: '10',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  (0, r.jsx)('circle', {
                    cx: '60',
                    cy: '45',
                    r: '16',
                    fill: '#f4efe6',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('circle', { cx: '53', cy: '45', r: '2.8', fill: n.line }),
                  (0, r.jsx)('circle', { cx: '67', cy: '45', r: '2.8', fill: n.line }),
                ],
              }),
              'sin toma de tierra',
            ],
          },
          humedad: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('path', {
                    d: 'M1 30 L60 12 L119 30',
                    fill: 'none',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('line', {
                    x1: '60',
                    y1: '12',
                    x2: '60',
                    y2: '89',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                ],
              }),
              'techo y esquina limpios',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('path', {
                    d: 'M1 30 L60 12 L119 30',
                    fill: 'none',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('line', {
                    x1: '60',
                    y1: '12',
                    x2: '60',
                    y2: '89',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M60 14 C48 16 40 26 46 36 C50 44 44 52 52 56 C58 60 62 50 60 40 Z',
                    fill: '#b8a07a',
                    opacity: '0.55',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M60 14 C70 18 78 24 74 34 C70 42 76 48 68 50 C62 52 60 44 60 36 Z',
                    fill: '#6b5b45',
                    opacity: '0.45',
                  }),
                ],
              }),
              'cerco amarillento o moho en la esquina',
            ],
          },
          capilaridad: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '1',
                    y: '74',
                    width: '118',
                    height: '15',
                    fill: '#d9cfc0',
                  }),
                  (0, r.jsx)('line', {
                    x1: '1',
                    y1: '74',
                    x2: '119',
                    y2: '74',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                ],
              }),
              'pared seca hasta el suelo',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('path', {
                    d: 'M1 50 C20 46 30 54 45 50 C60 46 75 55 90 49 C102 45 112 52 119 48 L119 74 L1 74 Z',
                    fill: '#c9bba4',
                    opacity: '0.7',
                  }),
                  [12, 26, 40, 55, 70, 84, 98, 110].map((e, a) =>
                    (0, r.jsx)(
                      'circle',
                      { cx: e, cy: 58 + (a % 3) * 5, r: '1.8', fill: '#fff' },
                      e,
                    ),
                  ),
                  (0, r.jsx)('path', {
                    d: 'M30 52 l6 -4 l5 5',
                    fill: 'none',
                    stroke: n.line,
                    strokeWidth: '1',
                  }),
                  (0, r.jsx)('rect', {
                    x: '1',
                    y: '74',
                    width: '118',
                    height: '15',
                    fill: '#d9cfc0',
                  }),
                  (0, r.jsx)('line', {
                    x1: '1',
                    y1: '74',
                    x2: '119',
                    y2: '74',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                ],
              }),
              'manchas y salitre en la parte baja',
            ],
          },
          grieta: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '40',
                    y: '22',
                    width: '40',
                    height: '44',
                    fill: '#cfe3ee',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M86 30 l3 4 l-2 3 l3 3',
                    fill: 'none',
                    stroke: n.line,
                    strokeWidth: '0.8',
                  }),
                ],
              }),
              'fisura fina en la pintura',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '40',
                    y: '22',
                    width: '40',
                    height: '44',
                    fill: '#cfe3ee',
                    stroke: n.line,
                    strokeWidth: '2',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M80 22 L86 16 L90 14 L96 8 L101 5 L106 1',
                    fill: 'none',
                    stroke: n.bad,
                    strokeWidth: '2.4',
                    strokeLinecap: 'round',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M40 66 L34 72 L30 75 L24 81 L18 89',
                    fill: 'none',
                    stroke: n.bad,
                    strokeWidth: '2.4',
                    strokeLinecap: 'round',
                  }),
                ],
              }),
              'grieta diagonal desde la esquina',
            ],
          },
          ventana: {
            ok: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '28',
                    y: '12',
                    width: '64',
                    height: '66',
                    rx: '2',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '5',
                  }),
                  (0, r.jsx)('rect', {
                    x: '35',
                    y: '19',
                    width: '50',
                    height: '52',
                    fill: '#cfe3ee',
                    stroke: n.ok,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('rect', {
                    x: '39',
                    y: '23',
                    width: '42',
                    height: '44',
                    fill: '#e6f1f7',
                    stroke: n.ok,
                    strokeWidth: '1.5',
                  }),
                ],
              }),
              'doble cristal y marco grueso',
            ],
            ojo: [
              (0, r.jsxs)(r.Fragment, {
                children: [
                  t,
                  (0, r.jsx)('rect', {
                    x: '28',
                    y: '12',
                    width: '64',
                    height: '66',
                    rx: '1',
                    fill: '#fff',
                    stroke: n.line,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('rect', {
                    x: '31',
                    y: '15',
                    width: '58',
                    height: '60',
                    fill: '#cfe3ee',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M95 30 q6 2 0 5 q-6 3 0 6',
                    fill: 'none',
                    stroke: n.bad,
                    strokeWidth: '1.5',
                  }),
                  (0, r.jsx)('path', {
                    d: 'M102 26 q6 2 0 5 q-6 3 0 6',
                    fill: 'none',
                    stroke: n.bad,
                    strokeWidth: '1.5',
                  }),
                ],
              }),
              'cristal simple, entra fr\xedo y ruido',
            ],
          },
        };
      function d({ id: e }) {
        let a = c[e];
        return (0, r.jsxs)('div', {
          className: 'ilus',
          children: [
            (0, r.jsx)(l, { tipo: 'ok', pie: a.ok[1], children: a.ok[0] }),
            (0, r.jsx)(l, { tipo: 'ojo', pie: a.ojo[1], children: a.ojo[0] }),
          ],
        });
      }
      var u = s(4609);
      function p({ items: e, marcas: a = {}, onMarca: s }) {
        let [n, l] = (0, i.useState)(null),
          t = !!s,
          c = e.filter((e) => a[e.id]).length,
          p = (0, u.g9)(e, a),
          [m] = (0, i.useState)(
            () =>
              (t ? u.xS.find((s) => e.some((e) => e.area === s && !a[e.id])) : u.xS[0]) ?? u.xS[0],
          );
        return (0, r.jsxs)('div', {
          className: 'cv',
          children: [
            t &&
              (0, r.jsxs)('div', {
                className: 'cv-prog',
                children: [
                  (0, r.jsxs)('span', {
                    children: [
                      c,
                      ' de ',
                      e.length,
                      ' revisados',
                      p.length ? ` \xb7 ${p.length} con \xabojo\xbb` : '',
                    ],
                  }),
                  (0, r.jsx)('span', {
                    className: 'mc-prog',
                    children: (0, r.jsx)('span', {
                      style: { width: `${(c / Math.max(1, e.length)) * 100}%` },
                    }),
                  }),
                ],
              }),
            u.xS.map((i) => {
              let c = e.filter((e) => e.area === i);
              if (!c.length) return null;
              let u = c.filter((e) => a[e.id]).length,
                p = c.filter((e) => 'ojo' === a[e.id]).length;
              return (0, r.jsxs)(
                'details',
                {
                  className: 'cv-area',
                  open: i === m,
                  children: [
                    (0, r.jsxs)('summary', {
                      children: [
                        (0, r.jsx)('span', { children: i }),
                        (0, r.jsxs)('span', {
                          className: 'cv-cnt',
                          children: [
                            p ? (0, r.jsxs)('em', { children: [p, ' ojo'] }) : null,
                            t ? `${u}/${c.length}` : c.length,
                            (0, r.jsx)(o.I, { name: 'chevron', size: 16 }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsx)('ul', {
                      children: c.map((e) => {
                        let i = a[e.id],
                          c = n === e.id;
                        return (0, r.jsxs)(
                          'li',
                          {
                            className: `cv-item${i ? ` ${i}` : ''}`,
                            children: [
                              (0, r.jsxs)('div', {
                                className: 'cv-fila',
                                children: [
                                  (0, r.jsxs)('button', {
                                    type: 'button',
                                    className: 'cv-t',
                                    'aria-expanded': c,
                                    onClick: () => l(c ? null : e.id),
                                    children: [
                                      (0, r.jsx)('b', { children: e.t }),
                                      (0, r.jsxs)('span', {
                                        className: 'cv-por',
                                        children: [
                                          c ? 'Cerrar' : '\xbfPor qu\xe9?',
                                          ' ',
                                          (0, r.jsx)(o.I, { name: 'chevron', size: 14 }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  t &&
                                    (0, r.jsxs)('div', {
                                      className: 'cv-btns',
                                      role: 'group',
                                      'aria-label': `Resultado: ${e.t}`,
                                      children: [
                                        (0, r.jsxs)('button', {
                                          type: 'button',
                                          'aria-pressed': 'ok' === i,
                                          className: 'ok',
                                          onClick: () => s(e.id, 'ok' === i ? null : 'ok'),
                                          children: [
                                            (0, r.jsx)(o.I, { name: 'check', size: 14, stroke: 3 }),
                                            ' Bien',
                                          ],
                                        }),
                                        (0, r.jsxs)('button', {
                                          type: 'button',
                                          'aria-pressed': 'ojo' === i,
                                          className: 'ojo',
                                          onClick: () => s(e.id, 'ojo' === i ? null : 'ojo'),
                                          children: [
                                            (0, r.jsx)(o.I, { name: 'alert', size: 14 }),
                                            ' Ojo',
                                          ],
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              c &&
                                (0, r.jsxs)('div', {
                                  className: 'cv-det',
                                  children: [
                                    (0, r.jsxs)('p', {
                                      children: [
                                        (0, r.jsx)('b', { children: 'Por qu\xe9 importa.' }),
                                        ' ',
                                        e.por,
                                      ],
                                    }),
                                    (0, r.jsxs)('p', {
                                      children: [
                                        (0, r.jsx)('b', { children: 'Si sale mal.' }),
                                        ' ',
                                        e.siMal,
                                      ],
                                    }),
                                    e.ejemplo &&
                                      (0, r.jsxs)('p', {
                                        className: 'cv-ej',
                                        children: [
                                          (0, r.jsx)(o.I, { name: 'info', size: 14 }),
                                          ' ',
                                          e.ejemplo,
                                        ],
                                      }),
                                    e.ilus && (0, r.jsx)(d, { id: e.ilus }),
                                  ],
                                }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    }),
                  ],
                },
                i,
              );
            }),
            t &&
              p.length > 0 &&
              (0, r.jsxs)('div', {
                className: 'cv-neg',
                children: [
                  (0, r.jsxs)('b', {
                    children: [
                      (0, r.jsx)(o.I, { name: 'target', size: 16 }),
                      ' Argumentos para tu oferta',
                    ],
                  }),
                  (0, r.jsx)('p', {
                    children:
                      'Lo que marcaste con \xabojo\xbb te da motivos para pedir rebaja. Pide presupuesto de cada arreglo y menci\xf3nalo en tu oferta:',
                  }),
                  (0, r.jsx)('ul', {
                    children: p.map((e) => (0, r.jsx)('li', { children: e.t }, e.id)),
                  }),
                ],
              }),
            (0, r.jsx)('p', {
              className: 'xsmall muted',
              children:
                'Orientativo: si ves algo serio (grietas, humedades grandes), que lo revise un t\xe9cnico antes de dar una se\xf1al.',
            }),
          ],
        });
      }
    },
    2477: (e, a, s) => {
      s.d(a, { d: () => d });
      var r = s(2229);
      let i = { precio: 35, edificio: 25, legal: 25, bolsillo: 15 },
        o = (e) => Math.max(0, Math.min(100, Math.round(e))),
        n = {
          estructura: 40,
          'no-compensa': 30,
          reforma: 25,
          antiguedad: 15,
          'reforma-incoherente': 10,
          eficiencia: 10,
          ascensor: 10,
          fotos: 5,
          bajo: 5,
          interior: 5,
        },
        l = {
          ocupado: 70,
          nuda: 70,
          subasta: 70,
          embargo: 70,
          usufructo: 70,
          alquilado: 45,
          vpo: 15,
          ubicacion: 10,
        },
        t = new Set(['ocupado', 'nuda', 'subasta', 'embargo', 'usufructo']),
        c = { reforma: 25, instalaciones: 15, ventanas: 10, humedades: 10 };
      function d(e, a) {
        return (function (e, a = [], s = {}) {
          let r = new Set(e.alertas.map((e) => e.id)),
            d = (e) => Object.entries(e).reduce((e, [a, s]) => e + (r.has(a) ? s : 0), 0),
            u = e.referencia?.pct ?? null,
            p = e.referencia?.tipo === 'tasacion',
            m = p ? (e.fiscal ? 60 : 125) : 250,
            h = null === u ? null : o(75 - m * u),
            j = a.filter((e) => 'ambar' === e.nivel).length,
            f = e.arreglos.some((e) => 'reforma' === e.id && e.t.startsWith('Rehacer')),
            x = e.arreglos.reduce((e, a) => e + ('reforma' === a.id && f ? 45 : (c[a.id] ?? 0)), 0),
            b = o(100 - d(n) - x - Math.min(5 * j, 20)),
            g = o(100 - d(l)),
            v = null;
          (null !== e.esfuerzo &&
            (v = e.esfuerzo <= 0.3 ? 100 : o(100 - ((e.esfuerzo - 0.3) / 0.15) * 80)),
            null !== e.faltaAhorro && e.faltaAhorro > 0 && (v = o((v ?? 100) - 30)));
          let y = [
              {
                id: 'precio',
                nombre: 'Precio',
                nota: h,
                por:
                  null === u
                    ? 'Falta el valor de la zona'
                    : `${Math.round(100 * Math.abs(u))} % ${u > 0 ? 'sobre' : 'bajo'} ${p ? `la media de todo ${e.referencia?.municipio ?? 'el municipio'} (pon tu barrio para afinar)` : e.referencia?.tipo === 'comparables' ? 'tus pisos de la zona' : 'tu zona'}`,
              },
              {
                id: 'edificio',
                nombre: 'Estado y edificio',
                nota: b,
                por:
                  null === s.anio
                    ? 'A\xf1ade el a\xf1o del edificio para afinar'
                    : 'Reforma, antig\xfcedad, energ\xeda y ascensor',
              },
              {
                id: 'legal',
                nombre: 'Situaci\xf3n legal',
                nota: g,
                por: s.conNota
                  ? 'Comprobada con la nota simple'
                  : 'Sin comprobar: sube la nota simple',
              },
              {
                id: 'bolsillo',
                nombre: 'Tu bolsillo',
                nota: v,
                por:
                  null === v
                    ? 'A\xf1ade tus ingresos y ahorro'
                    : 'Cuota frente a ingresos y ahorro',
              },
            ],
            k = y.filter((e) => null !== e.nota),
            N = k.reduce((e, a) => e + i[a.id], 0),
            P = o(k.reduce((e, a) => e + a.nota * i[a.id], 0) / N);
          [...r].some((e) => t.has(e))
            ? (P = Math.min(P, 35))
            : 'rojo' === e.veredicto && (P = Math.min(P, 45));
          let C = P >= 70 ? 'verde' : P >= 50 ? 'ambar' : 'rojo';
          return {
            global: P,
            etiqueta:
              'verde' === C ? 'Buena opci\xf3n' : 'ambar' === C ? 'Con matices' : 'Con riesgos',
            tono: C,
            partes: y,
            provisional: null === h,
          };
        })(e, (0, r.f)(a.anio), { anio: a.anio, conNota: !!a.nota });
      }
    },
    2673: (e, a, s) => {
      s.d(a, { m: () => i });
      var r = s(5155);
      function i({ p: e, avance: a = !1, compacta: s = !1 }) {
        return s
          ? (0, r.jsxs)('div', {
              className: 'np-cab np-compacta',
              children: [
                (0, r.jsxs)('div', {
                  className: `np-aro np-${e.tono}`,
                  style: { '--np': e.global },
                  children: [
                    (0, r.jsx)('b', { children: e.global }),
                    (0, r.jsx)('span', { children: '/100' }),
                  ],
                }),
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsx)('div', { className: 'verdict-k', children: 'Nota del piso' }),
                    (0, r.jsx)('div', { className: 'np-et', children: e.etiqueta }),
                    (0, r.jsx)('div', {
                      className: 'np-prov',
                      children: e.partes
                        .filter((e) => null !== e.nota)
                        .map((e) => `${e.nombre} ${e.nota}`)
                        .join(' \xb7 '),
                    }),
                  ],
                }),
              ],
            })
          : (0, r.jsxs)('section', {
              id: 'nota',
              className: 'card nota-piso',
              'aria-label': `Nota del piso: ${e.global} de 100`,
              children: [
                (0, r.jsxs)('div', {
                  className: 'np-cab',
                  children: [
                    (0, r.jsxs)('div', {
                      className: `np-aro np-${e.tono}`,
                      style: { '--np': e.global },
                      children: [
                        (0, r.jsx)('b', { children: e.global }),
                        (0, r.jsx)('span', { children: '/100' }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      children: [
                        (0, r.jsx)('div', { className: 'verdict-k', children: 'Nota del piso' }),
                        (0, r.jsx)('div', { className: 'np-et', children: e.etiqueta }),
                        e.provisional &&
                          (0, r.jsx)('div', {
                            className: 'np-prov',
                            children: 'Provisional: falta el valor de la zona',
                          }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsx)('ul', {
                  className: `np-partes${a ? ' np-avance' : ''}`,
                  'aria-hidden': a || void 0,
                  children: e.partes.map((e) =>
                    (0, r.jsxs)(
                      'li',
                      {
                        children: [
                          (0, r.jsxs)('div', {
                            className: 'np-fila',
                            children: [
                              (0, r.jsx)('span', { children: e.nombre }),
                              (0, r.jsx)('b', { children: a ? '00' : (e.nota ?? '—') }),
                            ],
                          }),
                          (0, r.jsx)('div', {
                            className: 'np-barra',
                            'aria-hidden': 'true',
                            children: (0, r.jsx)('i', {
                              className:
                                a || null === e.nota
                                  ? ''
                                  : e.nota >= 70
                                    ? 'verde'
                                    : e.nota >= 50
                                      ? 'ambar'
                                      : 'rojo',
                              style: { width: `${a ? 50 : (e.nota ?? 0)}%` },
                            }),
                          }),
                          !a && (0, r.jsx)('small', { children: e.por }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
                a &&
                  (0, r.jsxs)('p', {
                    className: 'np-lock small',
                    children: [
                      (0, r.jsx)('b', { children: 'Desglose y por qu\xe9' }),
                      ', en tu informe completo.',
                    ],
                  }),
                !a &&
                  (0, r.jsxs)('details', {
                    className: 'np-como',
                    children: [
                      (0, r.jsx)('summary', { children: 'C\xf3mo se calcula' }),
                      (0, r.jsx)('p', {
                        className: 'small muted',
                        children:
                          'Precio 35 %, estado y edificio 25 %, situaci\xf3n legal 25 % y tu bolsillo 15 %. Precio: 75 si piden justo el valor de referencia, y sube o baja 25 puntos por cada 10 % por debajo o por encima. Un riesgo legal grave (ocupado, nuda propiedad o subasta) deja la nota en 35 como mucho. Es una orientaci\xf3n, no una tasaci\xf3n.',
                      }),
                    ],
                  }),
              ],
            });
      }
    },
    4088: (e, a, s) => {
      s.d(a, { t: () => r });
      async function r(e, a = 240, s = 180, i = 0.6) {
        if ('undefined' == typeof document) return null;
        let o = await createImageBitmap(e),
          n = document.createElement('canvas');
        ((n.width = a), (n.height = s));
        let l = n.getContext('2d');
        if (!l) return null;
        let t = Math.max(a / o.width, s / o.height),
          c = a / t,
          d = s / t,
          u = (o.width - c) / 2,
          p = o.height > o.width ? Math.min(0.08 * o.height, o.height - d) : (o.height - d) / 2;
        (l.drawImage(o, u, Math.max(0, p), c, d, 0, 0, a, s), o.close?.());
        let m = n.toDataURL('image/jpeg', i);
        return m.length <= 4e4 ? m : n.toDataURL('image/jpeg', 0.4);
      }
    },
    4483: (e, a, s) => {
      s.d(a, { O: () => c });
      var r = s(5155),
        i = s(4911),
        o = s(2115),
        n = s(4472),
        l = s(8913),
        t = s(9977);
      function c({ piso: e, onCatastro: a }) {
        let [s, c] = (0, o.useState)(e.catastro?.rc ?? ''),
          [d, u] = (0, o.useState)(!1),
          [p, m] = (0, o.useState)(''),
          h = e.catastro,
          j = h && e.precio ? (0, n.xb)(h, { m2: e.m2, precio: e.precio }) : null;
        async function f(e) {
          e.preventDefault();
          let r = (0, n.$J)(s);
          if (!r)
            return m(
              'Son 20 letras y n\xfameros. Est\xe1 en el recibo del IBI, en la nota simple o en el anuncio.',
            );
          (u(!0), m(''));
          try {
            let e = await fetch(`/api/catastro?rc=${r}`),
              s = await e.json().catch(() => ({}));
            if (e.ok && s.catastro) {
              a(s.catastro);
              c(r);
              m('Datos públicos comprobados en el Catastro.');
            } else m(s.error ?? 'No hemos podido consultar el Catastro.');
          } catch {
            m('Sin conexi\xf3n: prueba otra vez.');
          } finally {
            u(!1);
          }
        }
        return (0, r.jsxs)('section', {
          id: 'catastro',
          className: 'card cat',
          'aria-labelledby': 'cat-t',
          style: { scrollMarginTop: 96 },
          children: [
            (0, r.jsx)('h2', { id: 'cat-t', children: 'Compru\xe9balo en el Catastro' }),
            (0, r.jsxs)('p', {
              className: 'muted small',
              children: [
                h?.origen === 'Navarra' || /navarra/i.test(e.ccaa || '')
                  ? 'Consulta pública de superficie principal, año y uso. Las zonas comunes pueden figurar aparte. Necesitas la '
                  : 'Gratis y oficial: metros reales, a\xf1o y uso. Si el anuncio infla los metros, tu oferta baja. Necesitas la ',
                (0, r.jsx)(i.Termino, { id: 'rc', children: 'referencia catastral' }),
                '.',
              ],
            }),
            h &&
              (0, r.jsxs)('div', {
                className: `cat-res ${j || !(0, n.FU)(h) ? 'ojo' : 'ok'}`,
                children: [
                  (0, r.jsxs)('dl', {
                    children: [
                      (0, r.jsxs)('div', {
                        children: [
                          (0, r.jsx)('dt', { children: 'Metros' }),
                          (0, r.jsx)('dd', {
                            children: h.m2
                              ? `${new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(h.m2)} m\xb2`
                              : '—',
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        children: [
                          (0, r.jsx)('dt', { children: 'A\xf1o' }),
                          (0, r.jsx)('dd', { children: h.anio ?? '—' }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        children: [
                          (0, r.jsx)('dt', { children: 'Uso' }),
                          (0, r.jsx)('dd', { children: h.uso ?? '—' }),
                        ],
                      }),
                    ],
                  }),
                  h.direccion &&
                    (0, r.jsx)('p', { className: 'xsmall muted', children: h.direccion }),
                  (0, r.jsx)('p', {
                    className: 'cat-v',
                    children:
                      h.origen === 'Navarra'
                        ? h.m2
                          ? 'Superficie principal oficial: puede excluir zonas comunes. No ajustamos la oferta automáticamente por esta diferencia.'
                          : 'Referencia de Navarra guardada; vuelve a comprobarla para obtener los datos oficiales.'
                        : (0, n.FU)(h)
                          ? j
                            ? (0, r.jsxs)(r.Fragment, {
                                children: [
                                  (0, r.jsx)(t.I, { name: 'alert', size: 16 }),
                                  ' El anuncio dice ',
                                  e.m2,
                                  ' m\xb2: faltan ',
                                  Math.round(j.dif),
                                  ' m\xb2. Ya hemos bajado tu oferta ',
                                  (0, l.Fb)(j.euros),
                                  '.',
                                ],
                              })
                            : (0, r.jsxs)(r.Fragment, {
                                children: [
                                  (0, r.jsx)(t.I, { name: 'check', size: 16 }),
                                  ' Los metros cuadran con el anuncio.',
                                ],
                              })
                          : (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)(t.I, { name: 'alert', size: 16 }),
                                ' No consta como vivienda: pide la licencia de cambio de uso antes de seguir.',
                              ],
                            }),
                  }),
                ],
              }),
            (0, r.jsxs)('form', {
              onSubmit: f,
              className: 'cat-form',
              children: [
                (0, r.jsx)('input', {
                  className: 'input',
                  'aria-label': 'Referencia catastral',
                  placeholder: 'Referencia catastral (20 caracteres)',
                  value: s,
                  maxLength: 30,
                  autoCapitalize: 'characters',
                  onChange: (e) => c(e.target.value),
                }),
                (0, r.jsx)('button', {
                  className: 'btn btn-primary',
                  disabled: d,
                  children: d ? 'Consultando…' : h ? 'Volver a comprobar' : 'Comprobar',
                }),
              ],
            }),
            p &&
              (0, r.jsx)('p', {
                className: h?.m2 ? 'msg-ok small' : 'msg-err small',
                role: 'status',
                children: p,
              }),
            (0, r.jsx)('a', {
              className: 'xsmall',
              href:
                h?.origen === 'Navarra' || /navarra/i.test(e.ccaa || '')
                  ? h?.rc
                    ? `https://catastro.navarra.es/alfanum/bienInmueble.aspx?BIENINMUEBLE=${encodeURIComponent(h.rc)}&lang=es`
                    : 'https://catastro.navarra.es/navegar/'
                  : n.ns,
              target: '_blank',
              rel: 'noopener noreferrer',
              children:
                h?.origen === 'Navarra' || /navarra/i.test(e.ccaa || '')
                  ? 'Consultar el Catastro de Navarra'
                  : '\xbfNo la tienes? B\xfascala por la direcci\xf3n en el Catastro',
            }),
          ],
        });
      }
    },
    4609: (e, a, s) => {
      s.d(a, { BO: () => i, g9: () => n, xS: () => r });
      let r = [
        'Electricidad',
        'Agua y humedades',
        'Estructura',
        'Ventanas, luz y ruido',
        'Edificio',
        'Papeles',
        'Barrio',
      ];
      function i(e, a = new Date().getFullYear()) {
        let s = e.anio ? a - e.anio : null,
          r = null !== s && s >= 40,
          n = [
            {
              id: 'cuadro',
              area: 'Electricidad',
              t: 'Abre el cuadro el\xe9ctrico',
              por: 'Un cuadro moderno, con diferencial y autom\xe1ticos, te protege de descargas e incendios. Si no lo tiene, la instalaci\xf3n es antigua y habr\xe1 que renovarla.',
              siMal:
                'Pregunta si tiene bolet\xedn el\xe9ctrico. Si hay que renovar la instalaci\xf3n, pide presupuesto y \xfasalo para negociar.',
              ejemplo:
                'Bien: una fila de interruptores y uno m\xe1s ancho con un bot\xf3n \xabT\xbb de prueba (el diferencial). Ojo: fusibles de rosca o un \xfanico interruptor.',
              ilus: 'cuadro',
            },
            {
              id: 'enchufes',
              area: 'Electricidad',
              t: 'Mira los enchufes de cocina y ba\xf1os',
              por: 'Los enchufes con toma de tierra (las dos pesta\xf1as met\xe1licas, arriba y abajo) evitan descargas con electrodom\xe9sticos y agua cerca.',
              siMal:
                'Sin toma de tierra es se\xf1al de instalaci\xf3n antigua: s\xfamalo a la reforma el\xe9ctrica.',
              ilus: 'enchufe',
            },
            r && {
              id: 'cables',
              area: 'Electricidad',
              t: 'Busca cables vistos o regletas encadenadas',
              por: `Con ${s} a\xf1os, la instalaci\xf3n puede ser la original: no est\xe1 pensada para la potencia que usamos hoy (inducci\xf3n, horno, aire acondicionado).`,
              siMal:
                'Pregunta cu\xe1ndo se renov\xf3 por \xfaltima vez. Si nunca, cuenta con renovarla.',
            },
            {
              id: 'presion',
              area: 'Agua y humedades',
              t: 'Abre el grifo y la ducha a la vez',
              por: 'Si la presi\xf3n baja mucho o el agua caliente tarda, puede haber tuber\xedas estrechas o con cal, o un calentador al l\xedmite.',
              siMal: 'Pregunta la edad del calentador o la caldera y de las tuber\xedas.',
            },
            {
              id: 'manchas',
              area: 'Agua y humedades',
              t: 'Mira techos, esquinas y bajo las ventanas',
              por: 'Las manchas oscuras, la pintura abombada o el olor a humedad delatan filtraciones o condensaci\xf3n. Una mano de pintura reciente en un solo punto puede estar tap\xe1ndolas.',
              siMal:
                'Pregunta qu\xe9 pas\xf3 y si se arregl\xf3 el origen (vecino de arriba, tejado, fachada). Pide la factura del arreglo.',
              ejemplo:
                'Ojo: un cerco amarillento en el techo del ba\xf1o o moho negro en la esquina del dormitorio.',
              ilus: 'humedad',
            },
            0 === e.planta && {
              id: 'capilaridad',
              area: 'Agua y humedades',
              t: 'Mira la parte baja de las paredes',
              por: 'En los bajos, la humedad puede subir desde el suelo (capilaridad): deja manchas blancas de salitre y pintura levantada en la parte baja de los muros.',
              siMal: 'Corregirla requiere obra. Pide presupuesto y neg\xf3cialo antes de ofertar.',
              ilus: 'capilaridad',
            },
            r && {
              id: 'tuberias',
              area: 'Agua y humedades',
              t: 'Pregunta por bajantes y tuber\xedas',
              por: 'En edificios antiguos pueden ser de plomo o de hierro: se corroen y acaban dando fugas.',
              siMal:
                'Si son las originales, cuenta con cambiarlas y pregunta si la comunidad tiene previsto cambiar las bajantes.',
            },
            {
              id: 'grietas',
              area: 'Estructura',
              t: 'Busca grietas sobre puertas y ventanas',
              por: 'Las grietas finas de la pintura son normales. Las diagonales, las que se abren hacia una esquina o las que atraviesan la pared pueden indicar movimientos del edificio.',
              siMal:
                'Si ves grietas diagonales o anchas, no sigas adelante sin que las vea un t\xe9cnico (arquitecto o aparejador).',
              ilus: 'grieta',
            },
            {
              id: 'puertas',
              area: 'Estructura',
              t: 'Abre y cierra puertas; mira si el suelo est\xe1 nivelado',
              por: 'Puertas que rozan o se abren solas y suelos con pendiente pueden ser se\xf1al de asentamientos.',
              siMal: 'Com\xe9ntalo con un t\xe9cnico antes de dar una se\xf1al.',
              ejemplo: 'Truco: deja una canica o una botella tumbada en el suelo y mira si rueda.',
            },
            {
              id: 'ventanas',
              area: 'Ventanas, luz y ruido',
              t: 'Revisa las ventanas',
              por: 'Sin doble cristal o con cierres que no ajustan, tendr\xe1s fr\xedo, ruido y facturas altas. Cambiarlas todas es una obra cara.',
              siMal: 'S\xfamalas al coste de reforma y \xfasalo como argumento.',
              ejemplo:
                'Bien: dos cristales con c\xe1mara de aire y marco de PVC o aluminio con rotura de puente t\xe9rmico. Ojo: cristal simple y marco de aluminio fino.',
              ilus: 'ventana',
            },
            {
              id: 'luz',
              area: 'Ventanas, luz y ruido',
              t: 'F\xedjate en la luz y la orientaci\xf3n',
              por: 'La orientaci\xf3n decide cu\xe1nto sol entra y cu\xe1nto gastar\xe1s en calefacci\xf3n. En Espa\xf1a, el sal\xf3n al sur es lo m\xe1s buscado.',
              siMal: 'Si de d\xeda tienen las luces encendidas para la visita, el piso es oscuro.',
              ejemplo: 'Abre la br\xfajula del m\xf3vil en el sal\xf3n para ver la orientaci\xf3n.',
            },
            {
              id: 'ruido',
              area: 'Ventanas, luz y ruido',
              t: 'Cierra las ventanas y escucha un minuto',
              por: 'El ruido de la calle, de los bares o de los vecinos no sale en las fotos y no tiene arreglo f\xe1cil.',
              siMal: 'Vuelve a otra hora antes de decidir.',
            },
            {
              id: 'edificio',
              area: 'Edificio',
              t: 'Mira portal, escalera, fachada y tejado',
              por: 'El estado del edificio es lo que acabar\xe1s pagando en derramas. Un portal descuidado suele ser una comunidad con pocos fondos.',
              siMal: 'Pregunta si hay obras previstas y si la comunidad tiene fondo de reserva.',
            },
            !1 === e.ascensor
              ? {
                  id: 'ascensor',
                  area: 'Edificio',
                  t: 'Pregunta si hay proyecto de ascensor',
                  por: 'Sin ascensor el piso es m\xe1s dif\xedcil de vender. Si la comunidad aprueba ponerlo, pagar\xe1s tu parte.',
                  siMal:
                    'Si ya est\xe1 aprobado, pregunta la cuota y qui\xe9n la paga: lo pactado en las arras manda.',
                }
              : {
                  id: 'ascensor',
                  area: 'Edificio',
                  t: 'Pregunta por el ascensor',
                  por: 'Un ascensor antiguo puede necesitar una reforma obligatoria que pagan los vecinos.',
                  siMal:
                    'Pregunta cu\xe1ndo pas\xf3 la \xfaltima inspecci\xf3n y si hay mejoras pendientes.',
                },
            {
              id: 'acta',
              area: 'Edificio',
              t: 'Pide el acta de la \xfaltima junta',
              por: 'Ah\xed aparecen derramas aprobadas, obras, pleitos y vecinos morosos: lo que el vendedor no suele contar.',
              siMal:
                'Si hay una derrama aprobada antes de la venta, negocia por escrito que la pague el vendedor.',
            },
            r && {
              id: 'ite',
              area: 'Edificio',
              t: 'Pide la inspecci\xf3n t\xe9cnica del edificio (ITE o IEE)',
              por: `Con ${s} a\xf1os, el edificio debe haberla pasado. Si sali\xf3 desfavorable, habr\xe1 obras obligatorias.`,
              siMal: 'Pide el informe y las obras pendientes por escrito.',
            },
            {
              id: 'nota',
              area: 'Papeles',
              t: 'Pide la nota simple',
              por: 'Confirma qui\xe9n es el due\xf1o y si hay hipotecas, embargos u otras cargas sobre el piso.',
              siMal:
                'Si hay cargas, deben cancelarse antes o en la misma firma. Ponlo en las arras.',
              ejemplo:
                'Se pide en registradores.org con la direcci\xf3n o la referencia catastral.',
            },
            {
              id: 'catastro',
              area: 'Papeles',
              t: 'Compara los metros con el Catastro',
              por: 'Los anuncios suelen dar metros construidos, a veces con zonas comunes. Si el Catastro dice bastante menos, el precio real por m\xb2 es m\xe1s alto.',
              siMal: 'Usa los metros reales para calcular el €/m\xb2 y negociar.',
              ejemplo:
                'Anuncio de 90 m\xb2 y Catastro de 78 m\xb2: pagar\xedas un 15 % m\xe1s por cada metro de lo que cre\xedas.',
            },
            {
              id: 'deuda',
              area: 'Papeles',
              t: 'Pide el certificado de deuda cero de la comunidad',
              por: 'Las cuotas que deba el vendedor del a\xf1o en curso y los tres anteriores quedan ligadas al piso (art. 9 de la Ley de Propiedad Horizontal): podr\xedan reclam\xe1rtelas a ti.',
              siMal: 'Sin certificado, no firmes. Si hay deuda, que se pague en la firma.',
            },
            {
              id: 'energia',
              area: 'Papeles',
              t: 'Mira el certificado energ\xe9tico',
              por: 'Es obligatorio para vender. La letra (de A a G) te da una idea de cu\xe1nto gastar\xe1s en calefacci\xf3n y aire.',
              siMal:
                'Una letra F o G suele significar ventanas y aislamiento malos: m\xe1s gasto cada mes.',
            },
            {
              id: 'noche',
              area: 'Barrio',
              t: 'Vuelve de noche o en fin de semana',
              por: 'El ruido, el aparcamiento y el ambiente cambian mucho seg\xfan la hora y el d\xeda.',
              siMal: 'Si algo no te encaja, desc\xe1rtalo: hay m\xe1s pisos.',
            },
            {
              id: 'servicios',
              area: 'Barrio',
              t: 'Recorre el barrio a pie',
              por: 'Lo que vas a usar cada d\xeda: transporte, s\xfaper, colegio, centro de salud.',
              siMal: 'Apunta los minutos andando. Comp\xe1ralo entre tus pisos.',
            },
          ].filter(Boolean);
        if (!e.obraNueva) return n;
        let l = new Set(['ventanas', 'luz', 'ruido', 'energia', 'noche', 'servicios']);
        return [...o, ...n.filter((e) => l.has(e.id))];
      }
      let o = [
        {
          id: 'on-calidades',
          area: 'Estructura',
          t: 'Compara con la memoria de calidades',
          por: 'Lo que ves debe coincidir con lo firmado: suelos, puertas, carpinter\xedas, cocina y ba\xf1os. El piso piloto no vale si no est\xe1 por escrito.',
          siMal:
            'Si algo no coincide, pide que lo cambien antes de la escritura o que lo compensen. Por escrito.',
          ejemplo: 'Ojo: la memoria dice \xabtarima de roble\xbb y han puesto laminado.',
        },
        {
          id: 'on-acabados',
          area: 'Estructura',
          t: 'Revisa acabados y apunta cada desperfecto',
          por: 'En la entrega se hace la lista de repasos: lo que no apuntes, cuesta m\xe1s reclamarlo. El promotor responde 1 a\xf1o de los acabados.',
          siMal: 'Foto de cada fallo y lista firmada por el promotor con fecha de arreglo.',
          ejemplo: 'Rayas en el suelo, juntas mal rematadas, puertas que rozan, pintura saltada.',
        },
        {
          id: 'on-pruebas',
          area: 'Electricidad',
          t: 'Prueba todo: luces, enchufes, grifos y climatizaci\xf3n',
          por: 'Que todo funcione el primer d\xeda evita discutir despu\xe9s si el fallo era de origen.',
          siMal:
            'Ap\xfantalo en la lista de repasos. Si es de habitabilidad (humedades, aislamiento), la garant\xeda es de 3 a\xf1os.',
        },
        {
          id: 'on-comunes',
          area: 'Edificio',
          t: 'Mira las zonas comunes y el garaje',
          por: 'Piscina, ascensor, portal y garaje deben estar terminados y con sus permisos, no \xabpendientes\xbb.',
          siMal: 'Pregunta la fecha de terminaci\xf3n por escrito y qui\xe9n paga mientras tanto.',
        },
        {
          id: 'on-papeles',
          area: 'Papeles',
          t: 'Licencia de primera ocupaci\xf3n, final de obra y seguro decenal',
          por: 'Sin licencia de primera ocupaci\xf3n (o declaraci\xf3n responsable) no dar\xe1s de alta suministros. El seguro decenal cubre la estructura 10 a\xf1os.',
          siMal: 'No firmes la escritura sin ellos.',
        },
      ];
      function n(e, a) {
        return e.filter((e) => 'ojo' === a[e.id]);
      }
    },
    4911: (e, a, s) => {
      s.d(a, { Termino: () => n });
      var r = s(5155),
        i = s(2115);
      let o = {
        itp: {
          t: 'ITP',
          d: 'Impuesto de Transmisiones Patrimoniales: el impuesto de comprar un piso de segunda mano. Lo fija cada comunidad (del 6 al 10 % del precio, con rebajas para j\xf3venes y familias).',
        },
        tasado: {
          t: 'Valor tasado',
          d: 'Lo que un tasador oficial dice que vale el piso. El banco presta sobre el menor entre precio y tasaci\xf3n: si tasa bajo, pones t\xfa la diferencia.',
        },
        notaSimple: {
          t: 'Nota simple',
          d: 'Resumen del Registro de la Propiedad: qui\xe9n es el due\xf1o, cu\xe1ntos metros tiene inscritos y si tiene hipotecas o embargos. Cuesta unos 9 € en registradores.org.',
        },
        rc: {
          t: 'Referencia catastral',
          d: 'El \xabDNI\xbb del piso en el Catastro: 20 letras y n\xfameros. Est\xe1 en el recibo del IBI, en la nota simple y a veces en el anuncio.',
        },
        iva: {
          t: 'IVA',
          d: 'En la primera venta de una vivienda nueva (la del promotor) no se paga ITP sino IVA: 10 % del precio (4 % en VPO de r\xe9gimen especial). En Canarias es IGIC y en Ceuta y Melilla, IPSI.',
        },
        ajd: {
          t: 'AJD',
          d: 'Actos Jur\xeddicos Documentados: impuesto por la escritura ante notario. En obra nueva se paga adem\xe1s del IVA; lo fija cada comunidad (entre el 0,5 % y el 1,5 % del precio, aprox.).',
        },
        arras: {
          t: 'Arras',
          d: 'El contrato de reserva antes de la escritura: pagas una se\xf1al (suele ser el 10 %). Si te echas atr\xe1s la pierdes; si se echa atr\xe1s el vendedor, te devuelve el doble.',
        },
        tin: {
          t: 'TIN',
          d: 'El tipo de inter\xe9s que pagas cada a\xf1o por el pr\xe9stamo, sin gastos. Para comparar el coste total, mira tambi\xe9n los productos vinculados y la comisi\xf3n.',
        },
        euribor: {
          t: 'Eur\xedbor',
          d: 'El \xedndice al que se suman las hipotecas variables y mixtas (Eur\xedbor + diferencial). Cambia cada mes: si sube, sube tu cuota.',
        },
        vinculaciones: {
          t: 'Productos vinculados',
          d: 'Lo que el banco te pide contratar para darte un tipo m\xe1s bajo: seguros de hogar o vida, n\xf3mina, tarjetas… Cuestan dinero cada a\xf1o.',
        },
        fein: {
          t: 'FEIN',
          d: 'Ficha Europea de Informaci\xf3n Normalizada: la oferta oficial y detallada de la hipoteca. El banco debe d\xe1rtela al menos 10 d\xedas antes de firmar.',
        },
      };
      function n({ id: e, children: a }) {
        let [s, n] = (0, i.useState)(!1),
          l = (0, i.useId)(),
          t = o[e];
        return (0, r.jsxs)('span', {
          className: 'term',
          children: [
            a ?? t.t,
            (0, r.jsx)('button', {
              type: 'button',
              className: 'term-q',
              'aria-expanded': s,
              'aria-controls': l,
              'aria-label': `Qu\xe9 es ${t.t}`,
              onClick: (e) => {
                (e.preventDefault(), e.stopPropagation(), n(!s));
              },
              children: '?',
            }),
            s && (0, r.jsx)('span', { id: l, role: 'note', className: 'term-d', children: t.d }),
          ],
        });
      }
    },
    5690: (e, a, s) => {
      s.d(a, { D: () => p, y: () => u });
      var r = s(5155),
        i = s(2115),
        o = s(2619),
        n = s.n(o),
        l = s(63),
        t = s(9977),
        c = s(9463);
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
        let [e, a] = (0, i.useState)(null);
        return (
          (0, i.useEffect)(() => {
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
      function p() {
        let e = (0, l.usePathname)(),
          a = u();
        return (0, r.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, r.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((s) => {
              let i = [s.href, ...(s.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, r.jsxs)(
                n(),
                {
                  href: s.href,
                  className: `app-nav-item${i ? ' on' : ''}`,
                  'aria-current': i ? 'page' : void 0,
                  children: [
                    (0, r.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, r.jsx)(t.I, { name: s.icon, size: 22 }),
                        '/mis-pisos' === s.href && a
                          ? (0, r.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${a} guardados`,
                              children: a,
                            })
                          : null,
                      ],
                    }),
                    (0, r.jsx)('span', { className: 'app-nav-l desk-only', children: s.label }),
                    (0, r.jsx)('span', { className: 'app-nav-l mob-only', children: s.corto }),
                  ],
                },
                s.href,
              );
            }),
          }),
        });
      }
    },
    6739: (e, a, s) => {
      s.d(a, { G: () => o });
      var r = s(5155),
        i = s(8913);
      function o({ inf: e, oscuro: a, abierta: s }) {
        return (0, r.jsxs)('details', {
          className: `cascada${a ? ' oscuro' : ''}`,
          open: s,
          children: [
            (0, r.jsx)('summary', { children: '\xbfDe d\xf3nde sale esta cifra?' }),
            (0, r.jsxs)('ol', {
              children: [
                (0, r.jsxs)('li', {
                  className: 'c-ini',
                  children: [
                    (0, r.jsx)('span', { children: 'Piden' }),
                    (0, r.jsx)('b', { children: (0, i.Fb)(e.precio) }),
                  ],
                }),
                e.oferta.desglose.map((e) =>
                  (0, r.jsx)(
                    'li',
                    {
                      children: (0, r.jsxs)('details', {
                        children: [
                          (0, r.jsxs)('summary', {
                            children: [
                              (0, r.jsx)('span', { children: e.t }),
                              (0, r.jsxs)('b', { children: ['−', (0, i.Fb)(e.euros)] }),
                            ],
                          }),
                          (0, r.jsx)('p', { children: e.por }),
                        ],
                      }),
                    },
                    e.t,
                  ),
                ),
                (0, r.jsxs)('li', {
                  className: 'c-fin',
                  children: [
                    (0, r.jsx)('span', { children: 'Tu primera oferta' }),
                    (0, r.jsx)('b', { children: (0, i.Fb)(e.oferta.inicial) }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)('p', {
              className: 'c-nota',
              children: [
                'Si te contraofertan, sube hacia tu objetivo (',
                (0, i.Fb)(e.oferta.objetivoMin),
                '–',
                (0, i.Fb)(e.oferta.objetivoMax),
                ') y no pases de ',
                (0, i.Fb)(e.oferta.techo),
                '.',
              ],
            }),
          ],
        });
      }
    },
    8913: (e, a, s) => {
      s.d(a, { FB: () => i, Fb: () => o });
      var r = s(5704);
      let i = {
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
      let o = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
    9350: (e, a, s) => {
      s.d(a, { J: () => d });
      var r = s(5155),
        i = s(2115),
        o = s(3417),
        n = s(2084),
        l = s(8913);
      let t = [
        { id: 'usada', t: 'Segunda mano', d: 'Aqu\xed se negocia de verdad' },
        { id: 'terminada', t: 'Obra nueva terminada', d: 'Lista de precios del promotor' },
        { id: 'plano', t: 'Obra nueva sobre plano', d: 'En construcci\xf3n o por empezar' },
      ];
      function c({ a: e, onCambio: a }) {
        let [s, o] = (0, i.useState)(null === e.euros ? '' : String(e.euros));
        return (
          (0, i.useEffect)(() => o(null === e.euros ? '' : String(e.euros)), [e.euros]),
          (0, r.jsx)('input', {
            className: 'input aj-euros',
            inputMode: 'numeric',
            'aria-label': `Coste de ${e.t} en euros`,
            placeholder: 'Tu presupuesto',
            value: s,
            onChange: (e) => o(e.target.value.replace(/[^\d]/g, '')),
            onBlur: () => a('' === s ? null : Number(s)),
          })
        );
      }
      function d(e) {
        let { piso: a, inf: s } = e,
          d = (0, n.Y)(a),
          [u, p] = (0, i.useState)(a.zona ?? '');
        return (
          (0, i.useEffect)(() => p(a.zona ?? ''), [a.zona]),
          (0, r.jsxs)('section', {
            className: 'card aj',
            'aria-labelledby': 'aj-t',
            children: [
              (0, r.jsx)('h2', { id: 'aj-t', children: 'Ajusta tu piso' }),
              (0, r.jsx)('p', {
                className: 'muted small',
                children: 'Lo que no dice el anuncio cambia tu oferta. Toca y se recalcula.',
              }),
              (0, r.jsxs)('div', {
                className: 'aj-fila',
                children: [
                  (0, r.jsx)('span', {
                    className: 'aj-k',
                    id: 'aj-tipo',
                    children: 'Tipo de vivienda',
                  }),
                  (0, r.jsx)('div', {
                    className: 'aj-opciones aj-tipo',
                    role: 'radiogroup',
                    'aria-labelledby': 'aj-tipo',
                    children: t.map((s) => {
                      let i =
                        'usada' === s.id
                          ? !a.obraNueva
                          : a.obraNueva && (a.fase ?? 'terminada') === s.id;
                      return (0, r.jsxs)(
                        'button',
                        {
                          type: 'button',
                          role: 'radio',
                          'aria-checked': !!i,
                          onClick: () => {
                            (e.onPiso('obraNueva', 'usada' !== s.id),
                              e.onPiso('fase', 'usada' === s.id ? null : s.id));
                          },
                          children: [
                            (0, r.jsx)('b', { children: s.t }),
                            (0, r.jsx)('small', { children: s.d }),
                          ],
                        },
                        s.id,
                      );
                    }),
                  }),
                ],
              }),
              (0, r.jsxs)('div', {
                className: 'aj-fila',
                children: [
                  (0, r.jsx)('label', {
                    htmlFor: 'aj-zona',
                    className: 'aj-k',
                    children: 'Barrio o calle',
                  }),
                  (0, r.jsx)('input', {
                    id: 'aj-zona',
                    className: 'input',
                    placeholder: `Ej.: Centro${a.municipio ? `, ${a.municipio}` : ''}`,
                    value: u,
                    maxLength: 80,
                    onChange: (e) => p(e.target.value),
                    onBlur: () => e.onPiso('zona', u.trim() || null),
                  }),
                  (0, r.jsx)('small', {
                    className: 'muted',
                    children:
                      s.referencia?.tipo === 'comparables'
                        ? `Comparado con ${s.referencia.n} pisos que has guardado en esta zona.`
                        : a.zona
                          ? `Guarda ${Math.max(1, o.lO - e.nComparables)} piso${o.lO - e.nComparables == 1 ? '' : 's'} m\xe1s de esta zona y lo compararemos con ellos, no con todo ${a.municipio ?? 'el municipio'}.`
                          : `Ponlo y compararemos con tus pisos del mismo barrio, no con la media de todo ${a.municipio ?? 'el municipio'}.`,
                  }),
                ],
              }),
              a.obraNueva
                ? (0, r.jsx)('p', {
                    className: 'aj-total',
                    children:
                      'Obra nueva: los desperfectos los arregla el promotor en garant\xeda (1 a\xf1o acabados, 3 habitabilidad, 10 estructura). Ap\xfantalos por escrito en la entrega.',
                  })
                : (0, r.jsxs)('div', {
                    className: 'aj-fila',
                    children: [
                      (0, r.jsx)('span', {
                        className: 'aj-k',
                        id: 'aj-obra',
                        children: 'Estado del piso',
                      }),
                      (0, r.jsx)('div', {
                        className: 'aj-opciones',
                        role: 'radiogroup',
                        'aria-labelledby': 'aj-obra',
                        children: n.CT.map((a) =>
                          (0, r.jsxs)(
                            'button',
                            {
                              type: 'button',
                              role: 'radio',
                              'aria-checked': d === a.id || (!d && 'listo' === a.id),
                              onClick: () => e.onPiso('obra', a.id),
                              children: [
                                (0, r.jsx)('b', { children: a.t }),
                                (0, r.jsx)('small', { children: a.d }),
                              ],
                            },
                            a.id,
                          ),
                        ),
                      }),
                    ],
                  }),
              s.arreglos.length > 0 &&
                (0, r.jsxs)('div', {
                  className: 'aj-fila',
                  children: [
                    (0, r.jsx)('span', { className: 'aj-k', children: 'Lo que cuesta arreglarlo' }),
                    (0, r.jsx)('ul', {
                      className: 'aj-arreglos',
                      children: s.arreglos.map((s) =>
                        (0, r.jsxs)(
                          'li',
                          {
                            children: [
                              (0, r.jsxs)('div', {
                                children: [
                                  (0, r.jsx)('b', { children: s.t }),
                                  (0, r.jsxs)('small', {
                                    className: 'muted',
                                    children: [
                                      null !== s.min && null !== s.max
                                        ? `${(0, l.Fb)(s.min)} – ${(0, l.Fb)(s.max)}. `
                                        : '',
                                      s.por,
                                    ],
                                  }),
                                ],
                              }),
                              (0, r.jsx)(c, {
                                a: s,
                                onCambio: (r) =>
                                  (function (s, r) {
                                    let i = { ...(a.arreglos ?? {}) };
                                    (null === r ? delete i[s] : (i[s] = r),
                                      e.onPiso('arreglos', i));
                                  })(s.id, r),
                              }),
                            ],
                          },
                          s.id,
                        ),
                      ),
                    }),
                    s.oferta.porObra > 0 &&
                      (0, r.jsxs)('p', {
                        className: 'aj-total',
                        children: [
                          'Tu oferta baja ',
                          (0, r.jsx)('b', { children: (0, l.Fb)(s.oferta.porObra) }),
                          ' por obras. Si tienes presupuesto real, escr\xedbelo: manda el tuyo.',
                        ],
                      }),
                  ],
                }),
              (0, r.jsxs)('div', {
                className: 'aj-fila',
                children: [
                  (0, r.jsx)('span', { className: 'aj-k', id: 'aj-fin', children: 'Tu hipoteca' }),
                  (0, r.jsx)('div', {
                    className: 'segmented aj-fin',
                    role: 'radiogroup',
                    'aria-labelledby': 'aj-fin',
                    children: o.jn.map((a) =>
                      (0, r.jsx)(
                        'button',
                        {
                          type: 'button',
                          role: 'radio',
                          'aria-checked': s.financiacion === a,
                          'aria-pressed': s.financiacion === a,
                          onClick: () => e.onComprador('financiacion', a),
                          children: 0 === a ? 'Contado' : `${Math.round(100 * a)}\u00a0%`,
                        },
                        a,
                      ),
                    ),
                  }),
                  (0, r.jsx)('small', {
                    className: 'muted',
                    children:
                      0 === s.financiacion
                        ? `Pagas todo de tus ahorros: ${(0, l.Fb)(s.ahorroNecesario)} con impuestos y gastos.`
                        : `El banco pone ${(0, l.Fb)(s.hipoteca)}; t\xfa, ${(0, l.Fb)(s.ahorroNecesario)} con impuestos y gastos${s.totalArreglos ? ' y obras' : ''}. Cuota: ${(0, l.Fb)(s.cuota)}/mes.`,
                  }),
                ],
              }),
            ],
          })
        );
      }
    },
  },
]);
