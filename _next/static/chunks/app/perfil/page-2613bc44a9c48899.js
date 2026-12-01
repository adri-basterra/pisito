(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3921],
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
    258: (e, a, s) => {
      'use strict';
      let r;
      s.d(a, { _G: () => o, D: () => c, HH: () => b });
      let n = 'pl_ruta',
        i = 'pl_pisos',
        t = 'pl_academia',
        l = 'pl_nube_t',
        c = 'pl-ruta',
        o = 'pl-academia',
        d = 'pl-pisos',
        u = !1,
        h = !1;
      function m(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function p(e, a) {
        try {
          null === a ? localStorage.removeItem(e) : localStorage.setItem(e, a);
        } catch {}
      }
      let f = (e) => {
        try {
          return JSON.parse(m(e) ?? 'null');
        } catch {
          return null;
        }
      };
      function j() {
        let e = f(n),
          a = f(i),
          s = f(t),
          r = !e && !s && !(Array.isArray(a) && a.length),
          c = Number(m(l)) || null;
        return { ruta: e, academia: s, pisos: Array.isArray(a) ? a : [], vacio: r, t: c };
      }
      async function x() {
        let e = j(),
          a = e.t ?? Date.now();
        (p(l, String(a)),
          await fetch('/api/datos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ruta: e.ruta, pisos: e.pisos, academia: e.academia, t: a }),
          }).catch(() => null));
      }
      function g() {
        u && !h && (p(l, String(Date.now())), clearTimeout(r), (r = setTimeout(x, 1200)));
      }
      async function b() {
        if (!u) {
          ((u = !0),
            window.addEventListener(d, g),
            window.addEventListener(c, g),
            window.addEventListener(o, g));
          try {
            var e, a;
            let s = await fetch('/api/datos', { cache: 'no-store' });
            if (!s.ok) return;
            let r = await s.json(),
              u = j(),
              m = !r.ruta && !r.academia && !(Array.isArray(r.pisos) && r.pisos.length),
              f =
                ((e = { t: u.t, vacio: u.vacio }),
                (a = { t: r.t, vacio: m }).vacio && e.vacio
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
            ('subir' === f && (await x()),
              'bajar' === f &&
                ((h = !0),
                p(n, r.ruta ? JSON.stringify(r.ruta) : null),
                p(i, JSON.stringify(Array.isArray(r.pisos) ? r.pisos : [])),
                p(t, r.academia ? JSON.stringify(r.academia) : null),
                p(l, String(r.t ?? Date.now())),
                window.dispatchEvent(new Event(d)),
                window.dispatchEvent(new Event(c)),
                window.dispatchEvent(new Event(o)),
                (h = !1)));
          } catch {}
        }
      }
    },
    4225: (e, a, s) => {
      'use strict';
      s.d(a, {
        A7: () => o,
        B$: () => h,
        EP: () => d,
        Gm: () => c,
        IX: () => j,
        OF: () => u,
        cu: () => f,
        sd: () => r,
        zE: () => m,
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
        n = 'pl_plan',
        i = 'pl_analisis_usados';
      function t(e) {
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
      let c = {
        eur: 3 * r.mensual.eur - r.pase.eur,
        pct: Math.round((1 - r.pase.eur / (3 * r.mensual.eur)) * 100),
      };
      function o() {
        return 'mensual';
      }
      function d(e) {
        l(n, e);
      }
      function u() {
        try {
          localStorage.removeItem(n);
        } catch {}
      }
      let h = 'pl-acceso';
      async function m() {
        try {
          let e = await fetch('/api/acceso', { cache: 'no-store' });
          if (!e.ok) return null;
          let a = await e.json();
          return (
            a.entrado && (a.activo && a.plan ? d(a.plan) : u(), window.dispatchEvent(new Event(h))),
            a
          );
        } catch {
          return null;
        }
      }
      function p() {
        return Number(t(i) ?? '0') || 0;
      }
      function f() {
        l(i, String(p() + 1));
      }
      function j() {
        return !0;
      }
    },
    5690: (e, a, s) => {
      'use strict';
      s.d(a, { D: () => h, y: () => u });
      var r = s(5155),
        n = s(2115),
        i = s(2619),
        t = s.n(i),
        l = s(63),
        c = s(9977),
        o = s(9463);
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
      function h() {
        let e = (0, l.usePathname)(),
          a = u();
        return (0, r.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, r.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((s) => {
              let n = [s.href, ...(s.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, r.jsxs)(
                t(),
                {
                  href: s.href,
                  className: `app-nav-item${n ? ' on' : ''}`,
                  'aria-current': n ? 'page' : void 0,
                  children: [
                    (0, r.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, r.jsx)(c.I, { name: s.icon, size: 22 }),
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
    8001: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 9562));
    },
    8743: (e, a, s) => {
      'use strict';
      s.d(a, { hl: () => l, ig: () => c, ll: () => t });
      var r = s(258);
      let n = 'pl_academia';
      function i(e) {
        try {
          return JSON.parse(localStorage.getItem(e) ?? 'null');
        } catch {
          return null;
        }
      }
      function t() {
        let e = i('pl_ruta');
        return e && e.perfil ? e : null;
      }
      function l() {
        let e = i(n);
        return new Set(Array.isArray(e?.leidas) ? e.leidas : []);
      }
      function c(e, a = !0) {
        let s = l();
        a ? s.add(e) : s.delete(e);
        try {
          (localStorage.setItem(n, JSON.stringify({ leidas: [...s] })),
            window.dispatchEvent(new Event(r._G)));
        } catch {}
      }
    },
    9562: (e, a, s) => {
      'use strict';
      s.d(a, { Perfil: () => p });
      var r = s(5155),
        n = s(2115),
        i = s(2619),
        t = s.n(i),
        l = s(9977),
        c = s(4225),
        o = s(5690),
        d = s(2357),
        u = s(8743),
        h = s(7972),
        m = s(9463);
      function p() {
        let [e, a] = (0, n.useState)('cargando'),
          [s, i] = (0, n.useState)('email'),
          [l, d] = (0, n.useState)(''),
          [u, h] = (0, n.useState)(''),
          [m, p] = (0, n.useState)(!1),
          [j, x] = (0, n.useState)(''),
          g = 'portal' === new URLSearchParams(window.location.search).get('error');
        async function b(e, a) {
          (p(!0), x(''));
          try {
            let s = await fetch(e, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(a),
              }),
              r = await s.json().catch(() => ({}));
            if (!s.ok) throw Error(r.error ?? 'Algo ha fallado. Int\xe9ntalo de nuevo.');
            return r;
          } catch (e) {
            return (x(e instanceof Error ? e.message : 'Algo ha fallado.'), null);
          } finally {
            p(!1);
          }
        }
        async function v(e) {
          (e.preventDefault(), (await b('/api/acceso/codigo', { email: l })) && i('codigo'));
        }
        async function w(e) {
          (e.preventDefault(),
            (await b('/api/acceso/verificar', { email: l, codigo: u })) &&
              (await (0, c.zE)(),
              window.location.assign(
                window.PISITO_BASE ? window.PISITO_BASE + 'app/' : '/app.html',
              )));
        }
        async function N() {
          (await fetch('/api/acceso', { method: 'DELETE' }).catch(() => null),
            (0, c.OF)(),
            a({ entrado: !1 }),
            i('email'),
            h(''));
        }
        return (
          (0, n.useEffect)(() => {
            (0, c.zE)().then(a);
          }, []),
          (0, r.jsxs)(r.Fragment, {
            children: [
              (0, r.jsx)(o.D, {}),
              (0, r.jsx)('section', {
                className: 'section cuenta',
                children: (0, r.jsx)('div', {
                  className: 'container narrow',
                  children:
                    'cargando' === e
                      ? (0, r.jsx)('p', {
                          className: 'muted',
                          role: 'status',
                          children: 'Cargando tu cuenta…',
                        })
                      : e?.entrado
                        ? (0, r.jsx)(f, { estado: e, errorPortal: g, onSalir: N })
                        : (0, r.jsxs)('div', {
                            className: 'card card-shadow cuenta-card',
                            children: [
                              (0, r.jsx)('h1', { children: 'Entra en tu cuenta' }),
                              (0, r.jsx)('p', {
                                className: 'muted',
                                children:
                                  'Usa el email con el que pagaste. Te enviamos un c\xf3digo, sin contrase\xf1as.',
                              }),
                              'email' === s
                                ? (0, r.jsxs)('form', {
                                    onSubmit: v,
                                    className: 'cuenta-form',
                                    children: [
                                      (0, r.jsx)('label', {
                                        htmlFor: 'cuenta-email',
                                        className: 'entrada-label',
                                        children: 'Email',
                                      }),
                                      (0, r.jsx)('input', {
                                        id: 'cuenta-email',
                                        className: 'input',
                                        type: 'email',
                                        required: !0,
                                        autoComplete: 'email',
                                        inputMode: 'email',
                                        placeholder: 'tu@email.com',
                                        value: l,
                                        onChange: (e) => d(e.target.value),
                                      }),
                                      (0, r.jsx)('button', {
                                        className: 'btn btn-lg btn-primary',
                                        type: 'submit',
                                        disabled: m,
                                        children: m ? 'Enviando…' : 'Enviarme el c\xf3digo',
                                      }),
                                    ],
                                  })
                                : (0, r.jsxs)('form', {
                                    onSubmit: w,
                                    className: 'cuenta-form',
                                    children: [
                                      (0, r.jsxs)('label', {
                                        htmlFor: 'cuenta-codigo',
                                        className: 'entrada-label',
                                        children: [
                                          'C\xf3digo de 6 cifras enviado a ',
                                          (0, r.jsx)('b', { children: l }),
                                        ],
                                      }),
                                      (0, r.jsx)('input', {
                                        id: 'cuenta-codigo',
                                        className: 'input cuenta-codigo',
                                        required: !0,
                                        autoComplete: 'one-time-code',
                                        inputMode: 'numeric',
                                        pattern: '[0-9]{6}',
                                        maxLength: 6,
                                        placeholder: '123456',
                                        value: u,
                                        onChange: (e) => h(e.target.value.replace(/\D/g, '')),
                                        autoFocus: !0,
                                      }),
                                      (0, r.jsx)('button', {
                                        className: 'btn btn-lg btn-primary',
                                        type: 'submit',
                                        disabled: m || 6 !== u.length,
                                        children: m ? 'Comprobando…' : 'Entrar',
                                      }),
                                      (0, r.jsx)('button', {
                                        type: 'button',
                                        className: 'btn btn-ghost',
                                        onClick: () => {
                                          (i('email'), x(''));
                                        },
                                        children: 'Cambiar email',
                                      }),
                                    ],
                                  }),
                              j &&
                                (0, r.jsx)('p', {
                                  className: 'msg-err small',
                                  role: 'alert',
                                  children: j,
                                }),
                              (0, r.jsxs)('p', {
                                className: 'xsmall muted',
                                children: [
                                  '\xbfA\xfan no tienes plan? ',
                                  (0, r.jsx)(t(), { href: '/academia', children: 'Ver planes' }),
                                ],
                              }),
                            ],
                          }),
                }),
              }),
            ],
          })
        );
      }
      function f({ estado: e, errorPortal: a, onSalir: s }) {
        let n = (0, u.ll)(),
          i = n?.perfil,
          c = i?.ccaa ? h.R8.find((e) => e.id === i.ccaa)?.nombre : null,
          o = i ? h.Pv.find((e) => e.id === i.fase)?.t : null;
        return (0, r.jsxs)('div', {
          className: 'pf',
          children: [
            (0, r.jsxs)('div', {
              className: 'pf-cab',
              children: [
                (0, r.jsx)('span', {
                  className: 'pf-av',
                  'aria-hidden': 'true',
                  children: e.email.slice(0, 1).toUpperCase(),
                }),
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsx)('h1', { children: 'Perfil' }),
                    (0, r.jsx)('p', { className: 'muted', children: e.email }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)(j, {}),
            (0, r.jsxs)('section', {
              className: 'pf-card',
              children: [
                (0, r.jsx)('h2', { children: 'Tu perfil de compra' }),
                i
                  ? (0, r.jsxs)('ul', {
                      className: 'pf-datos',
                      children: [
                        (0, r.jsxs)('li', {
                          children: [
                            (0, r.jsx)('span', { children: 'Comunidad' }),
                            (0, r.jsx)('b', { children: c ?? '—' }),
                          ],
                        }),
                        (0, r.jsxs)('li', {
                          children: [
                            (0, r.jsx)('span', { children: 'Menor de 35' }),
                            (0, r.jsx)('b', { children: i.menor35 ? 'S\xed' : 'No' }),
                          ],
                        }),
                        (0, r.jsxs)('li', {
                          children: [
                            (0, r.jsx)('span', { children: 'Hipoteca' }),
                            (0, r.jsx)('b', { children: i.hipoteca ? 'S\xed' : 'No' }),
                          ],
                        }),
                        (0, r.jsxs)('li', {
                          children: [
                            (0, r.jsx)('span', { children: 'D\xf3nde est\xe1s' }),
                            (0, r.jsx)('b', { children: o ?? '—' }),
                          ],
                        }),
                      ],
                    })
                  : (0, r.jsx)('p', { className: 'muted', children: 'A\xfan no lo has creado.' }),
                (0, r.jsxs)(t(), {
                  href: '/mi-compra?editar=1',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [
                        (0, r.jsx)(l.I, { name: 'pen', size: 18 }),
                        ' ',
                        i ? 'Editar mi perfil' : 'Crear mi perfil (1 min)',
                      ],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)(d.U, {}),
            (0, r.jsxs)('section', {
              className: 'pf-card',
              children: [
                (0, r.jsx)('h2', { children: 'Herramientas' }),
                (0, r.jsxs)(t(), {
                  href: '/presupuesto',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [(0, r.jsx)(l.I, { name: 'calc', size: 18 }), ' Mi presupuesto'],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                (0, r.jsxs)(t(), {
                  href: '/zonas',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [(0, r.jsx)(l.I, { name: 'scale', size: 18 }), ' Precios por zona'],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                (0, r.jsxs)(t(), {
                  href: '/comparar',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [(0, r.jsx)(l.I, { name: 'list', size: 18 }), ' Comparar pisos'],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                (0, r.jsxs)(t(), {
                  href: '/mi-compra',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [(0, r.jsx)(l.I, { name: 'target', size: 18 }), ' Hoja de ruta'],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)('section', {
              className: 'pf-card pf-help',
              children: [
                (0, r.jsx)('h2', { children: 'Ayuda' }),
                (0, r.jsxs)('a', {
                  href: 'mailto:',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [(0, r.jsx)(l.I, { name: 'mail', size: 18 }), ' Escr\xedbenos'],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                (0, r.jsxs)(t(), {
                  href: '/legal/terminos',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [
                        (0, r.jsx)(l.I, { name: 'file', size: 18 }),
                        ' T\xe9rminos y privacidad',
                      ],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                (0, r.jsxs)(t(), {
                  href: '/perfil/suscripcion',
                  className: 'pf-row',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [
                        (0, r.jsx)(l.I, { name: 'settings', size: 18 }),
                        ' Suscripci\xf3n y facturaci\xf3n',
                      ],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('button', {
              type: 'button',
              className: 'btn btn-lg btn-secondary pf-salir',
              onClick: s,
              children: 'Cerrar sesi\xf3n',
            }),
          ],
        });
      }
      function j() {
        let [e, a] = (0, n.useState)(null);
        if (
          ((0, n.useEffect)(() => {
            let e = (0, u.ll)(),
              s = e ? (0, h.iu)(e.perfil) : [],
              r = s.reduce((e, a) => e + a.tareas.length, 0),
              n = new Set(e?.hechos ?? []),
              i = s.reduce((e, a) => e + a.tareas.filter((e) => n.has(e.id)).length, 0),
              t = e ? (0, h.SG)(s, n, (0, h.N1)(e.perfil.fase)) : null,
              l = (0, m.p0)().filter((e) => 'descartado' !== e.estado);
            a({
              hechos: i,
              total: r,
              fase: t?.fase.t ?? null,
              sig: t?.tarea ?? null,
              guardados: l.length,
              visitar: l.filter((e) => 'visitar' === e.estado).length,
              visitados: l.filter((e) => 'visitado' === e.estado).length,
              ofertas: l.filter((e) => 'ofertado' === e.estado).length,
            });
          }, []),
          !e)
        )
          return null;
        let s = e.total ? Math.round((e.hechos / e.total) * 100) : 0;
        return (0, r.jsxs)('section', {
          className: 'pf-card pf-busq',
          children: [
            (0, r.jsx)('h2', { children: 'Tu b\xfasqueda' }),
            e.total > 0
              ? (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsxs)('div', {
                      className: 'pf-progreso',
                      children: [
                        (0, r.jsxs)('div', {
                          className: 'pf-progreso-t',
                          children: [
                            (0, r.jsxs)('b', { children: [s, ' %'] }),
                            (0, r.jsxs)('span', {
                              children: [e.hechos, ' de ', e.total, ' pasos hechos'],
                            }),
                          ],
                        }),
                        (0, r.jsx)('div', {
                          className: 'pf-barra',
                          'aria-hidden': 'true',
                          children: (0, r.jsx)('i', { style: { width: `${s}%` } }),
                        }),
                        e.fase &&
                          (0, r.jsxs)('p', {
                            className: 'pf-fase',
                            children: ['Ahora: ', (0, r.jsx)('b', { children: e.fase })],
                          }),
                      ],
                    }),
                    e.sig &&
                      (0, r.jsxs)(t(), {
                        href: '/mi-compra',
                        className: 'pf-sig',
                        children: [
                          (0, r.jsxs)('span', {
                            children: [
                              (0, r.jsx)('small', { children: 'Siguiente paso' }),
                              e.sig.t,
                            ],
                          }),
                          (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                        ],
                      }),
                  ],
                })
              : (0, r.jsxs)(t(), {
                  href: '/mi-compra?editar=1',
                  className: 'pf-sig',
                  children: [
                    (0, r.jsxs)('span', {
                      children: [
                        (0, r.jsx)('small', { children: 'Empieza aqu\xed' }),
                        'Crea tu hoja de ruta (1 min)',
                      ],
                    }),
                    (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
            (0, r.jsxs)('ul', {
              className: 'pf-embudo',
              'aria-label': 'Tus pisos',
              children: [
                (0, r.jsxs)('li', {
                  children: [
                    (0, r.jsx)('b', { children: e.guardados }),
                    (0, r.jsx)('span', { children: 'Guardados' }),
                  ],
                }),
                (0, r.jsxs)('li', {
                  children: [
                    (0, r.jsx)('b', { children: e.visitar }),
                    (0, r.jsx)('span', { children: 'Por visitar' }),
                  ],
                }),
                (0, r.jsxs)('li', {
                  children: [
                    (0, r.jsx)('b', { children: e.visitados }),
                    (0, r.jsx)('span', { children: 'Visitados' }),
                  ],
                }),
                (0, r.jsxs)('li', {
                  children: [
                    (0, r.jsx)('b', { children: e.ofertas }),
                    (0, r.jsx)('span', { children: 'Con oferta' }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)(t(), {
              href: e.guardados ? '/mis-pisos' : '/analizar',
              className: 'pf-row',
              children: [
                (0, r.jsxs)('span', {
                  children: [
                    (0, r.jsx)(l.I, { name: 'home', size: 18 }),
                    ' ',
                    e.guardados ? 'Ver mis pisos' : 'Analiza tu primer piso',
                  ],
                }),
                (0, r.jsx)(l.I, { name: 'arrow', size: 16 }),
              ],
            }),
          ],
        });
      }
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 1216, 8441, 4197, 7358], () => e((e.s = 8001))),
      (_N_E = e.O()));
  },
]);
