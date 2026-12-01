(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [622],
  {
    63: (e, a, s) => {
      'use strict';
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
    203: (e, a, s) => {
      'use strict';
      s.d(a, { MiCompra: () => v });
      var r = s(5155),
        t = s(2115),
        n = s(2619),
        i = s.n(n),
        o = s(9977),
        l = s(5690),
        c = s(4225),
        d = s(7972),
        u = s(1817),
        m = s(258),
        p = s(3956);
      let h = 'pl_ruta';
      function f() {
        try {
          let e = JSON.parse(localStorage.getItem(h) ?? 'null');
          return e && e.perfil ? e : null;
        } catch {
          return null;
        }
      }
      function v() {
        let [e, a] = (0, t.useState)(!1),
          [s, n] = (0, t.useState)(!1),
          [i, o] = (0, t.useState)(null),
          [d, u] = (0, t.useState)(!1);
        function p(e) {
          o(e);
          try {
            (localStorage.setItem(h, JSON.stringify(e)), window.dispatchEvent(new Event(m.D)));
          } catch {}
        }
        return ((0, t.useEffect)(() => {
          (n('gratis' !== (0, c.A7)()),
            o(f()),
            a(!0),
            new URLSearchParams(window.location.search).get('editar') && u(!0));
          let e = () => o(f()),
            s = () => n('gratis' !== (0, c.A7)());
          return (
            window.addEventListener(m.D, e),
            window.addEventListener(c.B$, s),
            () => {
              (window.removeEventListener(m.D, e), window.removeEventListener(c.B$, s));
            }
          );
        }, []),
        e)
          ? (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsx)(l.D, {}),
                (0, r.jsx)('section', {
                  className: 'section mc',
                  children: (0, r.jsx)('div', {
                    className: 'container narrow',
                    children: s
                      ? !i || d
                        ? (0, r.jsx)(g, {
                            inicial: i?.perfil,
                            onListo: (e) => {
                              (p({ perfil: e, hechos: i?.hechos ?? [] }), u(!1));
                            },
                          })
                        : (0, r.jsx)(j, { g: i, onCambio: p, onEditar: () => u(!0) })
                      : (0, r.jsx)(x, {}),
                  }),
                }),
              ],
            })
          : (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsx)(l.D, {}),
                (0, r.jsx)('section', {
                  className: 'section',
                  children: (0, r.jsx)('div', {
                    className: 'container narrow',
                    children: (0, r.jsx)('p', { className: 'muted', children: 'Cargando…' }),
                  }),
                }),
              ],
            });
      }
      function g({ inicial: e, onListo: a }) {
        let [s, n] = (0, t.useState)(e?.ccaa ?? ''),
          [i, l] = (0, t.useState)(e ? e.menor35 : null),
          [c, u] = (0, t.useState)(e ? e.hipoteca : null),
          [m, p] = (0, t.useState)(e?.fase ?? null),
          h = s && null !== i && null !== c && m;
        return (0, r.jsxs)('form', {
          className: 'mc-preg card card-shadow',
          onSubmit: (e) => {
            (e.preventDefault(), h && a({ ccaa: s, menor35: i, hipoteca: c, fase: m }));
          },
          children: [
            (0, r.jsx)('h1', { children: 'Tu hoja de ruta' }),
            (0, r.jsx)('p', {
              className: 'muted',
              children:
                '4 preguntas y te decimos qu\xe9 hacer, paso a paso, para comprar pagando menos.',
            }),
            (0, r.jsx)('label', {
              className: 'mc-q',
              htmlFor: 'mc-ccaa',
              children: '\xbfEn qu\xe9 comunidad compras?',
            }),
            (0, r.jsxs)('select', {
              id: 'mc-ccaa',
              className: 'input',
              value: s,
              onChange: (e) => n(e.target.value),
              required: !0,
              children: [
                (0, r.jsx)('option', { value: '', children: 'Elige comunidad' }),
                d.R8.map((e) => (0, r.jsx)('option', { value: e.id, children: e.nombre }, e.id)),
              ],
            }),
            (0, r.jsx)(b, {
              q: '\xbfTienes menos de 35 a\xf1os?',
              valor: i,
              set: l,
              ops: [
                [!0, 'S\xed'],
                [!1, 'No'],
              ],
            }),
            (0, r.jsx)(b, {
              q: '\xbfVas a pedir hipoteca?',
              valor: c,
              set: u,
              ops: [
                [!0, 'S\xed'],
                [!1, 'No, pago al contado'],
              ],
            }),
            (0, r.jsx)(b, {
              q: '\xbfEn qu\xe9 punto est\xe1s?',
              valor: m,
              set: p,
              ops: d.Pv.map((e) => [e.id, e.t]),
              columna: !0,
            }),
            (0, r.jsxs)('button', {
              className: 'btn btn-lg btn-primary',
              type: 'submit',
              disabled: !h,
              children: ['Ver mi hoja de ruta ', (0, r.jsx)(o.I, { name: 'arrow', size: 18 })],
            }),
          ],
        });
      }
      function b({ q: e, valor: a, set: s, ops: t, columna: n }) {
        return (0, r.jsxs)('fieldset', {
          className: 'mc-op',
          children: [
            (0, r.jsx)('legend', { className: 'mc-q', children: e }),
            (0, r.jsx)('div', {
              className: n ? 'mc-op-col' : 'mc-op-fila',
              children: t.map(([e, t]) =>
                (0, r.jsxs)(
                  'button',
                  {
                    type: 'button',
                    'aria-pressed': a === e,
                    onClick: () => s(e),
                    children: [
                      a === e && (0, r.jsx)(o.I, { name: 'check', size: 16, stroke: 3 }),
                      ' ',
                      t,
                    ],
                  },
                  String(e),
                ),
              ),
            }),
          ],
        });
      }
      function j({ g: e, onCambio: a, onEditar: s }) {
        let n = (0, t.useMemo)(() => (0, d.iu)(e.perfil), [e.perfil]),
          l = (0, t.useMemo)(() => new Set(e.hechos), [e.hechos]),
          c = (0, d.N1)(e.perfil.fase),
          u = (0, d.SG)(n, l, c),
          m = n.reduce((e, a) => e + a.tareas.length, 0),
          p = n.reduce((e, a) => e + a.tareas.filter((e) => l.has(e.id)).length, 0),
          [h, f] = (0, t.useState)(u?.fase.id ?? null);
        function v(s, r) {
          let t = new Set(l);
          (r ? t.add(s) : t.delete(s), a({ ...e, hechos: [...t] }));
        }
        return (0, r.jsxs)('div', {
          className: 'mc-ruta',
          children: [
            (0, r.jsxs)('header', {
              className: 'mc-cab',
              children: [
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsx)('h1', { children: 'Tu compra' }),
                    (0, r.jsxs)('p', {
                      className: 'muted',
                      children: [p, ' de ', m, ' pasos hechos'],
                    }),
                  ],
                }),
                (0, r.jsxs)('button', {
                  type: 'button',
                  className: 'btn btn-sm btn-ghost',
                  onClick: s,
                  children: [(0, r.jsx)(o.I, { name: 'settings', size: 16 }), ' Mi perfil'],
                }),
              ],
            }),
            (0, r.jsx)('div', {
              className: 'mc-prog',
              role: 'progressbar',
              'aria-valuemin': 0,
              'aria-valuemax': m,
              'aria-valuenow': p,
              'aria-label': 'Progreso de tu compra',
              children: (0, r.jsx)('span', { style: { width: `${(p / m) * 100}%` } }),
            }),
            u
              ? (0, r.jsxs)('article', {
                  className: 'mc-sig',
                  children: [
                    (0, r.jsxs)('p', {
                      className: 'mc-sig-k',
                      children: ['Tu siguiente paso \xb7 ', u.fase.t],
                    }),
                    (0, r.jsx)('h2', { children: u.tarea.t }),
                    (0, r.jsx)('p', { children: u.tarea.d }),
                    (0, r.jsxs)('div', {
                      className: 'mc-sig-acc',
                      children: [
                        u.tarea.href &&
                          (0, r.jsxs)(i(), {
                            href: u.tarea.href,
                            className: 'btn btn-lg btn-light',
                            children: [
                              u.tarea.cta ?? 'Ir',
                              ' ',
                              (0, r.jsx)(o.I, { name: 'arrow', size: 18 }),
                            ],
                          }),
                        (0, r.jsxs)('button', {
                          type: 'button',
                          className: 'btn btn-lg mc-hecho',
                          onClick: () => v(u.tarea.id, !0),
                          children: [
                            (0, r.jsx)(o.I, { name: 'check', size: 18, stroke: 3 }),
                            ' Hecho',
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : (0, r.jsxs)('article', {
                  className: 'mc-sig',
                  children: [
                    (0, r.jsx)('p', { className: 'mc-sig-k', children: '\xa1Enhorabuena!' }),
                    (0, r.jsx)('h2', { children: 'Has completado toda tu hoja de ruta' }),
                    (0, r.jsx)('p', {
                      children:
                        'Disfruta de tu casa. Y si te ha ayudado, cu\xe9ntaselo a quien vaya a comprar.',
                    }),
                  ],
                }),
            (0, r.jsx)('ol', {
              className: 'mc-fases',
              children: n.map((e) => {
                let a = e.tareas.filter((e) => l.has(e.id)).length,
                  s = a === e.tareas.length,
                  t = h === e.id;
                return (0, r.jsxs)(
                  'li',
                  {
                    className: `mc-fase${s ? ' ok' : ''}`,
                    children: [
                      (0, r.jsxs)('button', {
                        type: 'button',
                        className: 'mc-fase-h',
                        'aria-expanded': t,
                        onClick: () => f(t ? null : e.id),
                        children: [
                          (0, r.jsx)('span', {
                            className: 'mc-fase-n',
                            children: s
                              ? (0, r.jsx)(o.I, { name: 'check', size: 16, stroke: 3 })
                              : e.n,
                          }),
                          (0, r.jsxs)('span', {
                            className: 'mc-fase-t',
                            children: [
                              (0, r.jsx)('b', { children: e.t }),
                              (0, r.jsx)('small', { children: e.resultado }),
                            ],
                          }),
                          (0, r.jsxs)('span', {
                            className: 'mc-fase-c',
                            children: [a, '/', e.tareas.length],
                          }),
                          (0, r.jsx)(o.I, { name: 'chevron', size: 18, className: 'mc-fase-ch' }),
                        ],
                      }),
                      t &&
                        (0, r.jsx)('ul', {
                          className: 'mc-tareas',
                          children: e.tareas.map((e) => {
                            let a = l.has(e.id);
                            return (0, r.jsxs)(
                              'li',
                              {
                                className: a ? 'hecha' : void 0,
                                children: [
                                  (0, r.jsxs)('label', {
                                    className: 'mc-check',
                                    children: [
                                      (0, r.jsx)('input', {
                                        type: 'checkbox',
                                        checked: a,
                                        onChange: (a) => v(e.id, a.target.checked),
                                      }),
                                      (0, r.jsx)('span', {
                                        'aria-hidden': 'true',
                                        children: (0, r.jsx)(o.I, {
                                          name: 'check',
                                          size: 14,
                                          stroke: 3.5,
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('div', {
                                    children: [
                                      (0, r.jsx)('b', { children: e.t }),
                                      (0, r.jsx)('p', { children: e.d }),
                                      e.href &&
                                        (0, r.jsxs)(i(), {
                                          href: e.href,
                                          className: 'mc-link',
                                          children: [
                                            e.cta ?? 'Ir',
                                            ' ',
                                            (0, r.jsx)(o.I, { name: 'arrow', size: 14 }),
                                          ],
                                        }),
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
                  e.id,
                );
              }),
            }),
            (0, r.jsx)('p', {
              className: 'xsmall muted',
              children:
                'Consejos orientativos: la app orienta, no sustituye a un abogado, un tasador ni a tu banco.',
            }),
          ],
        });
      }
      function x() {
        return (0, r.jsxs)('div', {
          className: 'mc-lock card card-shadow',
          children: [
            (0, r.jsx)(o.I, { name: 'lock', size: 26 }),
            (0, r.jsx)('h1', { children: 'Tu hoja de ruta de compra' }),
            (0, r.jsx)('p', {
              children:
                'Qu\xe9 hacer en cada paso, adaptado a ti: presupuesto, b\xfasqueda, visita, negociaci\xf3n y arras.',
            }),
            (0, r.jsx)('ul', {
              children: [
                'Prep\xe1rate',
                'Busca como un pro',
                'Analiza cada piso',
                'Visita con ojo de experto',
                'Negocia',
                'Arras y firma',
              ].map((e, a) =>
                (0, r.jsxs)(
                  'li',
                  { children: [(0, r.jsx)('span', { children: a + 1 }), ' ', e] },
                  e,
                ),
              ),
            }),
            (0, r.jsxs)(i(), {
              href: '/academia',
              className: 'btn btn-lg btn-primary',
              children: [p.NB, ' ', (0, r.jsx)(o.I, { name: 'arrow', size: 18 })],
            }),
            (0, r.jsx)(u.t, {}),
            (0, r.jsxs)('p', {
              className: 'xsmall muted',
              children: [
                '\xbfYa pagaste? ',
                (0, r.jsx)(i(), { href: '/perfil', children: 'Entra en tu cuenta' }),
                '.',
              ],
            }),
          ],
        });
      }
    },
    258: (e, a, s) => {
      'use strict';
      let r;
      s.d(a, { _G: () => c, D: () => l, HH: () => j });
      let t = 'pl_ruta',
        n = 'pl_pisos',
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
      function h(e, a) {
        try {
          null === a ? localStorage.removeItem(e) : localStorage.setItem(e, a);
        } catch {}
      }
      let f = (e) => {
        try {
          return JSON.parse(p(e) ?? 'null');
        } catch {
          return null;
        }
      };
      function v() {
        let e = f(t),
          a = f(n),
          s = f(i),
          r = !e && !s && !(Array.isArray(a) && a.length),
          l = Number(p(o)) || null;
        return { ruta: e, academia: s, pisos: Array.isArray(a) ? a : [], vacio: r, t: l };
      }
      async function g() {
        let e = v(),
          a = e.t ?? Date.now();
        (h(o, String(a)),
          await fetch('/api/datos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ruta: e.ruta, pisos: e.pisos, academia: e.academia, t: a }),
          }).catch(() => null));
      }
      function b() {
        u && !m && (h(o, String(Date.now())), clearTimeout(r), (r = setTimeout(g, 1200)));
      }
      async function j() {
        if (!u) {
          ((u = !0),
            window.addEventListener(d, b),
            window.addEventListener(l, b),
            window.addEventListener(c, b));
          try {
            var e, a;
            let s = await fetch('/api/datos', { cache: 'no-store' });
            if (!s.ok) return;
            let r = await s.json(),
              u = v(),
              p = !r.ruta && !r.academia && !(Array.isArray(r.pisos) && r.pisos.length),
              f =
                ((e = { t: u.t, vacio: u.vacio }),
                (a = { t: r.t, vacio: p }).vacio && e.vacio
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
            ('subir' === f && (await g()),
              'bajar' === f &&
                ((m = !0),
                h(t, r.ruta ? JSON.stringify(r.ruta) : null),
                h(n, JSON.stringify(Array.isArray(r.pisos) ? r.pisos : [])),
                h(i, r.academia ? JSON.stringify(r.academia) : null),
                h(o, String(r.t ?? Date.now())),
                window.dispatchEvent(new Event(d)),
                window.dispatchEvent(new Event(l)),
                window.dispatchEvent(new Event(c)),
                (m = !1)));
          } catch {}
        }
      }
    },
    1817: (e, a, s) => {
      'use strict';
      s.d(a, { t: () => i });
      var r = s(5155),
        t = s(9977),
        n = s(3956);
      function i({ className: e = '' }) {
        return (0, r.jsxs)('p', {
          className: `lp-sello ${e}`,
          children: [(0, r.jsx)(t.I, { name: 'shield', size: 16 }), ' ', n.vx.sello],
        });
      }
    },
    3956: (e, a, s) => {
      'use strict';
      s.d(a, { NB: () => c, no: () => l, oW: () => n, vR: () => i, vx: () => t, zv: () => o });
      var r = s(4225);
      let t = {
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
        o = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        l = o(i(r.sd.mensual.eur)),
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
    4166: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 203));
    },
    4225: (e, a, s) => {
      'use strict';
      s.d(a, {
        A7: () => c,
        B$: () => m,
        EP: () => d,
        Gm: () => l,
        IX: () => v,
        OF: () => u,
        cu: () => f,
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
        t = 'pl_plan',
        n = 'pl_analisis_usados';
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
        eur: 3 * r.mensual.eur - r.pase.eur,
        pct: Math.round((1 - r.pase.eur / (3 * r.mensual.eur)) * 100),
      };
      function c() {
        return 'mensual';
      }
      function d(e) {
        o(t, e);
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
        return Number(i(n) ?? '0') || 0;
      }
      function f() {
        o(n, String(h() + 1));
      }
      function v() {
        return !0;
      }
    },
    5690: (e, a, s) => {
      'use strict';
      s.d(a, { D: () => m, y: () => u });
      var r = s(5155),
        t = s(2115),
        n = s(2619),
        i = s.n(n),
        o = s(63),
        l = s(9977),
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
        let [e, a] = (0, t.useState)(null);
        return (
          (0, t.useEffect)(() => {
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
        return (0, r.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, r.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((s) => {
              let t = [s.href, ...(s.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, r.jsxs)(
                i(),
                {
                  href: s.href,
                  className: `app-nav-item${t ? ' on' : ''}`,
                  'aria-current': t ? 'page' : void 0,
                  children: [
                    (0, r.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, r.jsx)(l.I, { name: s.icon, size: 22 }),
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
    7972: (e, a, s) => {
      'use strict';
      s.d(a, { N1: () => o, Pv: () => t, R8: () => c, SG: () => l, iu: () => i });
      var r = s(9646);
      let t = [
          { id: 'empezar', t: 'Estoy empezando', fase: 'prepara' },
          { id: 'buscar', t: 'Ya busco pisos', fase: 'busca' },
          { id: 'piso', t: 'Tengo un piso en mente', fase: 'analiza' },
          { id: 'negociar', t: 'Voy a hacer una oferta', fase: 'negocia' },
          { id: 'arras', t: 'Voy a firmar arras', fase: 'firma' },
        ],
        n = (e) => `${(Math.round(1e3 * e) / 10).toLocaleString('es-ES')} %`;
      function i(e) {
        let a = e.ccaa ? (0, r.Jn)(e.ccaa) : void 0,
          s =
            a && e.menor35 && (0, r.Th)(a.id, { menor35: !0 })
              ? a.reducciones.find((e) => 'joven' === e.caso)
              : void 0,
          t = a ? (0, r.g6)(a.id, 1e5, {}).tipo : null,
          i = s ? Math.min(...s.tramos.map((e) => e.tipo)) : null,
          o = s?.tramos.find((e) => e.tipo === i)?.hasta ?? null,
          l = e.hipoteca;
        return [
          {
            id: 'prepara',
            n: 1,
            t: 'Prep\xe1rate',
            resultado: 'Sabes cu\xe1nto puedes pagar',
            tareas: [
              {
                id: 'presupuesto',
                t: 'Calcula tu precio m\xe1ximo',
                d: 'Con tu sueldo y tus ahorros: precio recomendado, cuota y el dinero que necesitas el d\xeda de la firma.',
                href: '/presupuesto',
                cta: 'Calcular',
              },
              ...(l
                ? [
                    {
                      id: 'ahorro',
                      t: 'Ten ahorrado el 30 % del precio',
                      d: 'El banco suele financiar el 80 %. El 20 % restante y un 10–12 % de impuestos y gastos los pones t\xfa.',
                    },
                  ]
                : []),
              ...(s && null !== t && null !== i && i < t
                ? [
                    {
                      id: 'itp-joven',
                      t: 'Aprovecha tu rebaja de impuestos',
                      d: `En ${/^(Comunidad|Comunitat|Región)/.test(a.nombre) ? 'la ' : ''}${a.nombre}, por tener menos de 35, el ITP puede bajar del ${n(t)} al ${n(i)}${o ? ` (pisos de hasta ${o.toLocaleString('es-ES', { useGrouping: 'always' })} €)` : ''} si cumples los requisitos. Compru\xe9balo en tu presupuesto.`,
                      href: '/presupuesto',
                      cta: 'Ver mi rebaja',
                    },
                  ]
                : []),
              ...(l && e.menor35
                ? [
                    {
                      id: 'aval-ico',
                      t: 'Pregunta por el aval ICO para j\xf3venes',
                      d: 'Programa p\xfablico que avala parte del pr\xe9stamo a menores de 35 con ingresos limitados: puedes financiar m\xe1s del 80 %. Pregunta si tu banco lo ofrece.',
                    },
                  ]
                : []),
              ...(l
                ? [
                    {
                      id: 'preaprobacion',
                      t: 'Pide una preaprobaci\xf3n a 2 o 3 bancos',
                      d: 'Saber cu\xe1nto te prestan te da fuerza: el vendedor prefiere a quien puede firmar ya. Compara sus ofertas con seguros y vinculaciones incluidos.',
                      href: '/academia/hipoteca',
                      cta: 'Comparar ofertas',
                    },
                  ]
                : []),
            ],
          },
          {
            id: 'busca',
            n: 2,
            t: 'Busca como un pro',
            resultado: 'Ves los buenos pisos antes que el resto',
            tareas: [
              {
                id: 'estrategia',
                t: 'Configura tu b\xfasqueda en 15 minutos',
                d: 'Zona dibujada en el mapa, filtros que importan y alertas al momento en los portales.',
                href: '/mi-compra/buscar',
                cta: 'Ver la estrategia',
              },
              {
                id: 'rutina',
                t: 'Revisa 10 minutos al d\xeda, a primera hora',
                d: 'Los pisos buenos se reservan en d\xedas. Mira las alertas cada ma\xf1ana y llama ese mismo d\xeda.',
              },
              {
                id: 'chollos',
                t: 'Aprende las se\xf1ales de chollo',
                d: 'Bajadas de precio, prisa por vender, fotos malas, calendario fiscal del vendedor…',
                href: '/academia/senales-de-chollo',
                cta: 'Ver se\xf1ales',
              },
            ],
          },
          {
            id: 'analiza',
            n: 3,
            t: 'Analiza cada piso',
            resultado: 'Sabes si est\xe1 en precio y qu\xe9 esconde',
            tareas: [
              {
                id: 'analizar',
                t: 'Pega cada anuncio que te guste',
                d: 'En un minuto: precio frente a lo que tasan los bancos, gastos reales y puntos que revisar.',
                href: '/analizar',
                cta: 'Analizar un piso',
              },
              {
                id: 'descartar',
                t: 'Descarta sin pena los que salen en rojo',
                d: 'Ocupados, subastas o muy por encima de la zona: no merecen una visita.',
              },
              {
                id: 'comparar',
                t: 'Compara tus 2 o 3 favoritos',
                d: 'Coste real, cuota y alertas lado a lado.',
                href: '/comparar',
                cta: 'Comparar',
              },
            ],
          },
          {
            id: 'visita',
            n: 4,
            t: 'Visita con ojo de experto',
            resultado: 'Que no te la cuelen',
            tareas: [
              {
                id: 'llamada',
                t: 'Llama antes con 5 preguntas',
                d: '\xbfCu\xe1nto lleva a la venta? \xbfPor qu\xe9 venden? \xbfHa tenido ofertas? \xbfHay derramas aprobadas? \xbfSe entrega libre?',
              },
              {
                id: 'checklist',
                t: 'Lleva el checklist de visita del informe',
                d: 'Adaptado a cada piso: edad, planta y ascensor. Electricidad, humedades, estructura y edificio.',
                href: '/mis-pisos',
                cta: 'Mis pisos',
              },
              {
                id: 'segunda',
                t: 'Vuelve otra vez, a otra hora',
                d: 'Ruido, luz y vecinos cambian del d\xeda a la noche. Nunca reserves en la primera visita.',
              },
              {
                id: 'papeles',
                t: 'Pide la nota simple y mira el Catastro',
                d: 'Nota simple en registradores.org (unos 9 €): titular, cargas y embargos. En Catastro, que los metros coincidan.',
              },
            ],
          },
          {
            id: 'negocia',
            n: 5,
            t: 'Negocia',
            resultado: 'Pagas menos',
            tareas: [
              {
                id: 'oferta',
                t: 'Haz la primera oferta con argumentos',
                d: 'Usa la oferta y el mensaje del informe: valor de la zona, defectos y gastos, en euros.',
                href: '/mis-pisos',
                cta: 'Ver mi oferta',
              },
              {
                id: 'escrito',
                t: 'Ofrece por escrito y con plazo',
                d: 'Un email o mensaje con importe y fecha l\xedmite. Lo que no est\xe1 por escrito no existe.',
              },
              {
                id: 'techo',
                t: 'No ense\xf1es nunca tu precio m\xe1ximo',
                d: 'Ni a la agencia: cobra del vendedor. Sube poco a poco y con un motivo cada vez.',
              },
            ],
          },
          {
            id: 'firma',
            n: 6,
            t: 'Arras y firma',
            resultado: 'Firmas sin sustos',
            tareas: [
              {
                id: 'clausulas',
                t: 'Exige las cl\xe1usulas que protegen tu se\xf1al',
                d: l
                  ? 'Si no te dan la hipoteca o el banco tasa por debajo, recuperas la se\xf1al. Est\xe1n en tu informe, listas para pedir.'
                  : 'Cargas, estado del piso y plazos: si algo falla, recuperas la se\xf1al. Est\xe1n en tu informe.',
                href: '/mis-pisos',
                cta: 'Ver cl\xe1usulas',
              },
              {
                id: 'abogado',
                t: 'Revisa las arras antes de firmar',
                d: 'Sube el borrador y te marcamos qu\xe9 cl\xe1usulas faltan o te perjudican. Con una se\xf1al del 10 % del precio en juego, si hay dudas, que lo vea un abogado.',
                href: '/academia/arras',
                cta: 'Revisar arras',
              },
              ...(l
                ? [
                    {
                      id: 'tasacion',
                      t: 'Cuenta con la tasaci\xf3n del banco',
                      d: 'El banco presta sobre el valor m\xe1s bajo entre precio y tasaci\xf3n. Si tasa por debajo, la diferencia la pones t\xfa.',
                    },
                    {
                      id: 'fein',
                      t: 'Estudia la oferta vinculante (FEIN) con calma',
                      d: 'Por ley tienes 10 d\xedas antes de firmar y una visita gratis al notario para resolver dudas (Ley 5/2019).',
                    },
                  ]
                : []),
              {
                id: 'certificados',
                t: 'Antes de firmar: deuda cero y \xfaltimo IBI',
                d: 'Certificado de la comunidad sin deudas, \xfaltimo recibo del IBI pagado y nota simple actualizada ese d\xeda.',
              },
              {
                id: 'despues',
                t: 'Despu\xe9s: impuestos, suministros y padr\xf3n',
                d: 'El ITP se paga en plazo (suele ser 1 mes; con hipoteca lo suele gestionar la gestor\xeda). Cambia luz, agua y gas a tu nombre.',
              },
            ],
          },
        ];
      }
      function o(e) {
        return t.find((a) => a.id === e)?.fase ?? 'prepara';
      }
      function l(e, a, s) {
        let r = Math.max(
          0,
          e.findIndex((e) => e.id === s),
        );
        for (let s of [...e.slice(r), ...e.slice(0, r)]) {
          let e = s.tareas.find((e) => !a.has(e.id));
          if (e) return { fase: s, tarea: e };
        }
        return null;
      }
      let c = r.VG.map((e) => ({ id: e.id, nombre: e.nombre }));
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 8441, 4197, 7358], () => e((e.s = 4166))), (_N_E = e.O()));
  },
]);
