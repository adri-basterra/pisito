(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8868],
  {
    63: (e, a, r) => {
      'use strict';
      var s = r(7260);
      (r.o(s, 'useParams') &&
        r.d(a, {
          useParams: function () {
            return s.useParams;
          },
        }),
        r.o(s, 'usePathname') &&
          r.d(a, {
            usePathname: function () {
              return s.usePathname;
            },
          }),
        r.o(s, 'useRouter') &&
          r.d(a, {
            useRouter: function () {
              return s.useRouter;
            },
          }),
        r.o(s, 'useSearchParams') &&
          r.d(a, {
            useSearchParams: function () {
              return s.useSearchParams;
            },
          }));
    },
    2477: (e, a, r) => {
      'use strict';
      r.d(a, { d: () => d });
      var s = r(2229);
      let n = { precio: 35, edificio: 25, legal: 25, bolsillo: 15 },
        i = (e) => Math.max(0, Math.min(100, Math.round(e))),
        l = {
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
        o = {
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
        return (function (e, a = [], r = {}) {
          let s = new Set(e.alertas.map((e) => e.id)),
            d = (e) => Object.entries(e).reduce((e, [a, r]) => e + (s.has(a) ? r : 0), 0),
            m = e.referencia?.pct ?? null,
            u = e.referencia?.tipo === 'tasacion',
            p = u ? (e.fiscal ? 60 : 125) : 250,
            h = null === m ? null : i(75 - p * m),
            f = a.filter((e) => 'ambar' === e.nivel).length,
            b = e.arreglos.some((e) => 'reforma' === e.id && e.t.startsWith('Rehacer')),
            j = e.arreglos.reduce((e, a) => e + ('reforma' === a.id && b ? 45 : (c[a.id] ?? 0)), 0),
            x = i(100 - d(l) - j - Math.min(5 * f, 20)),
            g = i(100 - d(o)),
            v = null;
          (null !== e.esfuerzo &&
            (v = e.esfuerzo <= 0.3 ? 100 : i(100 - ((e.esfuerzo - 0.3) / 0.15) * 80)),
            null !== e.faltaAhorro && e.faltaAhorro > 0 && (v = i((v ?? 100) - 30)));
          let N = [
              {
                id: 'precio',
                nombre: 'Precio',
                nota: h,
                por:
                  null === m
                    ? 'Falta el valor de la zona'
                    : `${Math.round(100 * Math.abs(m))} % ${m > 0 ? 'sobre' : 'bajo'} ${u ? `la media de todo ${e.referencia?.municipio ?? 'el municipio'} (pon tu barrio para afinar)` : e.referencia?.tipo === 'comparables' ? 'tus pisos de la zona' : 'tu zona'}`,
              },
              {
                id: 'edificio',
                nombre: 'Estado y edificio',
                nota: x,
                por:
                  null === r.anio
                    ? 'A\xf1ade el a\xf1o del edificio para afinar'
                    : 'Reforma, antig\xfcedad, energ\xeda y ascensor',
              },
              {
                id: 'legal',
                nombre: 'Situaci\xf3n legal',
                nota: g,
                por: r.conNota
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
            y = N.filter((e) => null !== e.nota),
            F = y.reduce((e, a) => e + n[a.id], 0),
            z = i(y.reduce((e, a) => e + a.nota * n[a.id], 0) / F);
          [...s].some((e) => t.has(e))
            ? (z = Math.min(z, 35))
            : 'rojo' === e.veredicto && (z = Math.min(z, 45));
          let P = z >= 70 ? 'verde' : z >= 50 ? 'ambar' : 'rojo';
          return {
            global: z,
            etiqueta:
              'verde' === P ? 'Buena opci\xf3n' : 'ambar' === P ? 'Con matices' : 'Con riesgos',
            tono: P,
            partes: N,
            provisional: null === h,
          };
        })(e, (0, s.f)(a.anio), { anio: a.anio, conNota: !!a.nota });
      }
    },
    5003: (e, a, r) => {
      'use strict';
      r.d(a, { W: () => l });
      var s = r(5155),
        n = r(2619),
        i = r.n(n);
      function l(e) {
        return (0, s.jsx)('section', {
          className: 'page-hero',
          children: (0, s.jsxs)('div', {
            className: 'container',
            children: [
              (0, s.jsxs)('nav', {
                className: 'crumbs',
                'aria-label': 'Ruta',
                children: [
                  (0, s.jsx)(i(), { href: '/', children: 'Inicio' }),
                  (0, s.jsx)('span', { 'aria-hidden': 'true', children: '/' }),
                  (0, s.jsx)('span', { 'aria-current': 'page', children: e.crumb }),
                ],
              }),
              (0, s.jsx)('span', { className: 'eyebrow', children: e.eyebrow }),
              (0, s.jsx)('h1', { children: e.title }),
              (0, s.jsx)('p', { className: 'lead', children: e.lead }),
              e.pasos &&
                (0, s.jsx)('ol', {
                  className: 'stepper',
                  'aria-label': 'Pasos',
                  children: e.pasos.map((e, a) =>
                    (0, s.jsxs)(
                      'li',
                      {
                        className: 'off' === e.estado ? '' : e.estado,
                        children: [
                          (0, s.jsx)('span', { children: 'done' === e.estado ? '✓' : a + 1 }),
                          e.label,
                        ],
                      },
                      e.label,
                    ),
                  ),
                }),
            ],
          }),
        });
      }
    },
    5193: (e, a, r) => {
      'use strict';
      r.d(a, { T: () => s });
      let s = {
        rojo: { t: 'Cuidado', badge: 'badge-red' },
        ambar: { t: 'Negocia', badge: 'badge-amber' },
        verde: { t: 'Buena base', badge: 'badge-green' },
      };
    },
    5690: (e, a, r) => {
      'use strict';
      r.d(a, { D: () => u, y: () => m });
      var s = r(5155),
        n = r(2115),
        i = r(2619),
        l = r.n(i),
        o = r(63),
        t = r(9977),
        c = r(9463);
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
      function m() {
        let [e, a] = (0, n.useState)(null);
        return (
          (0, n.useEffect)(() => {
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
      function u() {
        let e = (0, o.usePathname)(),
          a = m();
        return (0, s.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, s.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((r) => {
              let n = [r.href, ...(r.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, s.jsxs)(
                l(),
                {
                  href: r.href,
                  className: `app-nav-item${n ? ' on' : ''}`,
                  'aria-current': n ? 'page' : void 0,
                  children: [
                    (0, s.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, s.jsx)(t.I, { name: r.icon, size: 22 }),
                        '/mis-pisos' === r.href && a
                          ? (0, s.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${a} guardados`,
                              children: a,
                            })
                          : null,
                      ],
                    }),
                    (0, s.jsx)('span', { className: 'app-nav-l desk-only', children: r.label }),
                    (0, s.jsx)('span', { className: 'app-nav-l mob-only', children: r.corto }),
                  ],
                },
                r.href,
              );
            }),
          }),
        });
      }
    },
    6461: (e, a, r) => {
      'use strict';
      r.d(a, { Comparador: () => b });
      var s = r(5155),
        n = r(2115),
        i = r(2619),
        l = r.n(i),
        o = r(8913),
        t = r(9463),
        c = r(9977),
        d = r(5003),
        m = r(5690),
        u = r(5193),
        p = r(2477);
      let h = (e) => (0, p.d)(e.inf, e.g.piso),
        f = [
          {
            label: 'Nota del piso',
            valor: (e) => -h(e).global,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsxs)('b', { children: [h(e).global, '/100'] }),
                  (0, s.jsx)('small', { children: h(e).etiqueta }),
                ],
              }),
            mejor: 'min',
          },
          {
            label: 'Precio',
            valor: (e) => e.inf.precio,
            ver: (e) => (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.precio) }),
            mejor: 'min',
          },
          {
            label: '€/m\xb2',
            valor: (e) => e.inf.precioM2,
            ver: (e) =>
              e.inf.precioM2 ? (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.precioM2) }) : '—',
            mejor: 'min',
          },
          {
            label: 'Coste real',
            valor: (e) => e.inf.costeReal,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.costeReal) }),
                  (0, s.jsxs)('small', {
                    children: ['con ITP y gastos', e.inf.agencia ? ' y agencia' : ''],
                  }),
                ],
              }),
            mejor: 'min',
          },
          {
            label: 'Ahorro el d\xeda de la firma',
            valor: (e) => e.inf.ahorroNecesario,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.ahorroNecesario) }),
                  null !== e.inf.faltaAhorro &&
                    (0, s.jsx)('small', {
                      className: e.inf.faltaAhorro > 0 ? 'tone-rojo' : 'tone-verde',
                      children:
                        e.inf.faltaAhorro > 0
                          ? `Te faltan ${(0, o.Fb)(e.inf.faltaAhorro)}`
                          : 'Te llega',
                    }),
                ],
              }),
            mejor: 'min',
          },
          {
            label: 'Cuota al mes',
            valor: (e) => e.inf.cuota,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.cuota) }),
                  (0, s.jsx)('small', {
                    className:
                      null === e.inf.esfuerzo
                        ? ''
                        : e.inf.esfuerzo > 0.35
                          ? 'tone-rojo'
                          : e.inf.esfuerzo > 0.3
                            ? 'tone-ambar'
                            : 'tone-verde',
                    children:
                      null === e.inf.esfuerzo
                        ? '80% a 30 a\xf1os'
                        : `${Math.round(100 * e.inf.esfuerzo)}% de tus ingresos`,
                  }),
                ],
              }),
            mejor: 'min',
          },
          {
            label: 'Gastos fijos',
            valor: (e) => e.inf.costesFijos,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsxs)('b', { children: [(0, o.Fb)(e.inf.costesFijos), '/mes'] }),
                  (0, s.jsx)('small', { children: 'comunidad, IBI, seguros' }),
                ],
              }),
            mejor: 'min',
          },
          {
            label: 'Alertas',
            valor: (e) =>
              e.inf.alertas.filter((e) => 'info' !== e.nivel).length +
              10 * e.inf.alertas.filter((e) => 'rojo' === e.nivel).length,
            ver: (e) => {
              let a = e.inf.alertas.filter((e) => 'rojo' === e.nivel).length,
                r = e.inf.alertas.filter((e) => 'ambar' === e.nivel).length;
              return (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: e.inf.alertas.length }),
                  (0, s.jsxs)('small', {
                    children: [a ? `${a} graves \xb7 ` : '', r, ' a revisar'],
                  }),
                ],
              });
            },
            mejor: 'min',
          },
          {
            label: 'Oferta',
            valor: () => null,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.oferta.inicial) }),
                  (0, s.jsxs)('small', {
                    children: [
                      'Objetivo ',
                      (0, o.Fb)(e.inf.oferta.objetivoMin),
                      '–',
                      (0, o.Fb)(e.inf.oferta.objetivoMax),
                    ],
                  }),
                ],
              }),
          },
          {
            label: 'Techo',
            valor: () => null,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)('b', { children: (0, o.Fb)(e.inf.oferta.techo) }),
                  (0, s.jsx)('small', { children: 'no pases de aqu\xed' }),
                ],
              }),
          },
          {
            label: 'A\xf1o \xb7 planta',
            valor: () => null,
            ver: (e) =>
              (0, s.jsxs)(s.Fragment, {
                children: [
                  e.g.piso.anio ?? '—',
                  ' \xb7 ',
                  null === e.g.piso.planta
                    ? '—'
                    : 0 === e.g.piso.planta
                      ? 'Bajo'
                      : `${e.g.piso.planta}\xaa`,
                  !1 === e.g.piso.ascensor ? ' sin ascensor' : '',
                ],
              }),
          },
        ];
      function b() {
        let [e, a] = (0, n.useState)(null),
          [r, i] = (0, n.useState)([]);
        ((0, n.useEffect)(() => {
          let s = () => {
            let e = (0, t.p0)();
            a(e);
            let r = (new URLSearchParams(window.location.search).get('ids') ?? '')
              .split(',')
              .filter((a) => e.some((e) => e.id === a));
            i((r.length ? r : e.map((e) => e.id)).slice(0, t.$3));
          };
          return (s(), window.addEventListener(t.vl, s), () => window.removeEventListener(t.vl, s));
        }, []),
          (0, n.useEffect)(() => {
            e?.length &&
              window.history.replaceState(
                null,
                '',
                r.length ? `/comparar?ids=${r.join(',')}` : '/comparar',
              );
          }, [r, e]));
        let p = (0, n.useMemo)(
          () =>
            r
              .map((a) => e?.find((e) => e.id === a))
              .filter((e) => !!e)
              .map((e) => ({ g: e, inf: (0, t.qs)(e) }))
              .filter((e) => !!e.inf),
          [r, e],
        );
        return (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsx)(m.D, {}),
            (0, s.jsx)(d.W, {
              crumb: 'Comparar pisos',
              eyebrow: `Hasta ${t.$3} pisos lado a lado`,
              title: 'Compara tus pisos',
              lead: 'Precio, coste real, ahorro, cuota, alertas y oferta de cada piso en una sola vista. En verde, el mejor de cada fila.',
            }),
            (0, s.jsx)('div', {
              className: 'container',
              style: { padding: '24px 16px 48px' },
              children:
                null === e
                  ? (0, s.jsxs)('div', {
                      className: 'card loading-card',
                      role: 'status',
                      children: [
                        (0, s.jsx)('span', { className: 'spinner', 'aria-hidden': 'true' }),
                        ' Cargando…',
                      ],
                    })
                  : e.length < 2
                    ? (0, s.jsxs)('div', {
                        className: 'card empty',
                        children: [
                          (0, s.jsx)('span', {
                            className: 'icon-box',
                            children: (0, s.jsx)(c.I, { name: 'list', size: 30 }),
                          }),
                          (0, s.jsx)('h2', {
                            children: e.length
                              ? 'Analiza otro piso para comparar'
                              : 'A\xfan no hay pisos que comparar',
                          }),
                          (0, s.jsx)('p', {
                            children: e.length
                              ? 'Ya tienes un piso guardado. Analiza al menos uno m\xe1s y aqu\xed ver\xe1s cu\xe1l te sale mejor de verdad.'
                              : 'Cada piso que analizas se guarda en tu dispositivo. Con dos o m\xe1s, aqu\xed ver\xe1s cu\xe1l te conviene.',
                          }),
                          (0, s.jsxs)('div', {
                            className: 'btn-row',
                            children: [
                              (0, s.jsxs)(l(), {
                                href: '/analizar',
                                className: 'btn btn-lg btn-primary',
                                children: [
                                  e.length ? 'Analizar otro piso' : 'Analiza tu primer piso',
                                  ' ',
                                  (0, s.jsx)(c.I, {
                                    name: 'arrow',
                                    size: 18,
                                    className: 'icon-move',
                                  }),
                                ],
                              }),
                              e.length > 0 &&
                                (0, s.jsx)(l(), {
                                  href: '/mis-pisos',
                                  className: 'btn btn-lg btn-secondary',
                                  children: 'Mis pisos',
                                }),
                            ],
                          }),
                        ],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                        children: [
                          (0, s.jsxs)('fieldset', {
                            className: 'card',
                            style: { marginBottom: 16, padding: 16 },
                            children: [
                              (0, s.jsxs)('legend', {
                                className: 'small',
                                style: { fontWeight: 650, padding: '0 6px' },
                                children: [
                                  'Elige qu\xe9 pisos comparar (',
                                  r.length,
                                  '/',
                                  t.$3,
                                  ')',
                                ],
                              }),
                              (0, s.jsx)('div', {
                                className: 'cmp-pick',
                                children: e.map((e) =>
                                  (0, s.jsxs)(
                                    'label',
                                    {
                                      className: 'check-pill',
                                      children: [
                                        (0, s.jsx)('input', {
                                          type: 'checkbox',
                                          checked: r.includes(e.id),
                                          disabled: !r.includes(e.id) && r.length >= t.$3,
                                          onChange: () => {
                                            let a;
                                            return (
                                              (a = e.id),
                                              i((e) =>
                                                e.includes(a)
                                                  ? e.filter((e) => e !== a)
                                                  : e.length < t.$3
                                                    ? [...e, a]
                                                    : e,
                                              )
                                            );
                                          },
                                        }),
                                        (0, o.Fb)(e.precio),
                                        e.piso.municipio ? ` \xb7 ${e.piso.municipio}` : '',
                                      ],
                                    },
                                    e.id,
                                  ),
                                ),
                              }),
                            ],
                          }),
                          0 === p.length
                            ? (0, s.jsx)('p', {
                                className: 'muted',
                                children: 'Marca al menos un piso.',
                              })
                            : (0, s.jsxs)(s.Fragment, {
                                children: [
                                  (0, s.jsx)('div', {
                                    className: 'cmp-wrap',
                                    tabIndex: 0,
                                    role: 'region',
                                    'aria-label': 'Tabla comparativa (desliza en horizontal)',
                                    children: (0, s.jsxs)('table', {
                                      className: 'cmp',
                                      children: [
                                        (0, s.jsx)('thead', {
                                          children: (0, s.jsxs)('tr', {
                                            children: [
                                              (0, s.jsx)('th', {
                                                scope: 'col',
                                                children: (0, s.jsx)('span', {
                                                  className: 'xsmall muted',
                                                  children: 'Piso',
                                                }),
                                              }),
                                              p.map(({ g: e, inf: a }) => {
                                                let r = u.T[a.veredicto];
                                                return (0, s.jsxs)(
                                                  'th',
                                                  {
                                                    scope: 'col',
                                                    children: [
                                                      (0, s.jsx)('span', {
                                                        className: `badge ${r.badge}`,
                                                        children: r.t,
                                                      }),
                                                      (0, s.jsx)('div', {
                                                        className: 'cmp-title',
                                                        children: e.titulo,
                                                      }),
                                                      (0, s.jsxs)(l(), {
                                                        href: (0, t.dj)(e),
                                                        className: 'linklike small',
                                                        children: [
                                                          'Ver informe ',
                                                          (0, s.jsx)(c.I, {
                                                            name: 'arrow',
                                                            size: 14,
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  },
                                                  e.id,
                                                );
                                              }),
                                            ],
                                          }),
                                        }),
                                        (0, s.jsx)('tbody', {
                                          children: f.map((e) => {
                                            let a = ((e) => {
                                              if (!e.mejor || p.length < 2) return null;
                                              let a = p.map(e.valor).filter((e) => null !== e);
                                              if (a.length < 2) return null;
                                              let r = Math.min(...a);
                                              return a.every((e) => e === r) ? null : r;
                                            })(e);
                                            return (0, s.jsxs)(
                                              'tr',
                                              {
                                                children: [
                                                  (0, s.jsx)('th', {
                                                    scope: 'row',
                                                    children: e.label,
                                                  }),
                                                  p.map((r) =>
                                                    (0, s.jsx)(
                                                      'td',
                                                      {
                                                        className:
                                                          null !== a && e.valor(r) === a
                                                            ? 'best'
                                                            : void 0,
                                                        children: e.ver(r),
                                                      },
                                                      r.g.id,
                                                    ),
                                                  ),
                                                ],
                                              },
                                              e.label,
                                            );
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  p.length > 1 &&
                                    (0, s.jsxs)('p', {
                                      className: 'cmp-hint',
                                      children: [
                                        (0, s.jsx)(c.I, { name: 'arrow', size: 16 }),
                                        ' Desliza la tabla para ver todos los pisos.',
                                      ],
                                    }),
                                ],
                              }),
                          (0, s.jsx)('p', {
                            className: 'disclaimer',
                            children:
                              'Comparativa orientativa con los datos de cada anuncio y tus correcciones. No sustituye una tasaci\xf3n, la nota simple ni la revisi\xf3n de un t\xe9cnico o abogado.',
                          }),
                        ],
                      }),
            }),
          ],
        });
      }
    },
    6942: (e, a, r) => {
      Promise.resolve().then(r.bind(r, 6461));
    },
    8913: (e, a, r) => {
      'use strict';
      r.d(a, { FB: () => n, Fb: () => i });
      var s = r(5704);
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
      s.env.NEXT_PUBLIC_SITE_URL ??
        (s.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${s.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      let i = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 8441, 4197, 7358], () => e((e.s = 6942))), (_N_E = e.O()));
  },
]);
