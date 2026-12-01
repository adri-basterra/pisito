(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2270],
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
    195: (e, a, s) => {
      'use strict';
      s.d(a, { K: () => n });
      var r = s(5155);
      let i = (e) => `${(Math.round(1e3 * e) / 10).toLocaleString('es-ES')}%`;
      function n({ itp: e, conPerfil: a }) {
        let s =
          e.fuente &&
          (0, r.jsxs)(r.Fragment, {
            children: [
              ' ',
              'Fuente:',
              ' ',
              (0, r.jsx)('a', {
                href: e.fuente.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                children: e.fuente.norma,
              }),
              ' ',
              '(comprobado el ',
              new Date(e.fuente.comprobado).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              }),
              ').',
            ],
          });
        return e.reduccion
          ? (0, r.jsxs)('p', {
              className: 'itp-nota ok',
              children: [
                (0, r.jsxs)('b', { children: ['ITP reducido: ', i(e.tipo)] }),
                ' en lugar del ',
                i(e.general),
                '. Requisitos: ',
                e.reduccion.requisitos,
                ' Si no los cumples, pagar\xedas ',
                i(e.general),
                '.',
                s,
              ],
            })
          : e.descartada
            ? (0, r.jsxs)('p', {
                className: 'itp-nota',
                children: ['Usamos el tipo general (', i(e.general), '). ', e.descartada.motivo, s],
              })
            : a && e.pendiente
              ? (0, r.jsxs)('p', {
                  className: 'itp-nota',
                  children: [
                    'A\xfan no hemos verificado los tipos reducidos de esta comunidad: usamos el general (',
                    i(e.general),
                    ').',
                  ],
                })
              : null;
      }
    },
    3888: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 9824));
    },
    5003: (e, a, s) => {
      'use strict';
      s.d(a, { W: () => o });
      var r = s(5155),
        i = s(2619),
        n = s.n(i);
      function o(e) {
        return (0, r.jsx)('section', {
          className: 'page-hero',
          children: (0, r.jsxs)('div', {
            className: 'container',
            children: [
              (0, r.jsxs)('nav', {
                className: 'crumbs',
                'aria-label': 'Ruta',
                children: [
                  (0, r.jsx)(n(), { href: '/', children: 'Inicio' }),
                  (0, r.jsx)('span', { 'aria-hidden': 'true', children: '/' }),
                  (0, r.jsx)('span', { 'aria-current': 'page', children: e.crumb }),
                ],
              }),
              (0, r.jsx)('span', { className: 'eyebrow', children: e.eyebrow }),
              (0, r.jsx)('h1', { children: e.title }),
              (0, r.jsx)('p', { className: 'lead', children: e.lead }),
              e.pasos &&
                (0, r.jsx)('ol', {
                  className: 'stepper',
                  'aria-label': 'Pasos',
                  children: e.pasos.map((e, a) =>
                    (0, r.jsxs)(
                      'li',
                      {
                        className: 'off' === e.estado ? '' : e.estado,
                        children: [
                          (0, r.jsx)('span', { children: 'done' === e.estado ? '✓' : a + 1 }),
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
    5690: (e, a, s) => {
      'use strict';
      s.d(a, { D: () => u, y: () => m });
      var r = s(5155),
        i = s(2115),
        n = s(2619),
        o = s.n(n),
        l = s(63),
        c = s(9977),
        d = s(9463);
      let t = [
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
        let [e, a] = (0, i.useState)(null);
        return (
          (0, i.useEffect)(() => {
            let e = () => a((0, d.p0)().length);
            return (
              e(),
              window.addEventListener(d.vl, e),
              window.addEventListener('storage', e),
              () => {
                (window.removeEventListener(d.vl, e), window.removeEventListener('storage', e));
              }
            );
          }, []),
          e
        );
      }
      function u() {
        let e = (0, l.usePathname)(),
          a = m();
        return (0, r.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, r.jsx)('div', {
            className: 'container app-nav-inner',
            children: t.map((s) => {
              let i = [s.href, ...(s.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, r.jsxs)(
                o(),
                {
                  href: s.href,
                  className: `app-nav-item${i ? ' on' : ''}`,
                  'aria-current': i ? 'page' : void 0,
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
    8913: (e, a, s) => {
      'use strict';
      s.d(a, { FB: () => i, Fb: () => n });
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
      let n = (e) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(e);
    },
    9824: (e, a, s) => {
      'use strict';
      s.d(a, { Calculadora: () => I });
      var r = s(5155),
        i = s(2115),
        n = s(2619),
        o = s.n(n),
        l = s(9646),
        c = s(7582),
        d = s(8913),
        t = s(9977),
        m = s(5003),
        u = s(5690),
        h = s(195);
      let p = {
          ahorro: '',
          ingresos: '',
          deudas: '0',
          ccaa: 'valenciana',
          edad: '32',
          interes: '3',
          agencia: !1,
          colchon: String(c.RL),
          joven: '',
          numerosa: !1,
          discapacidad: !1,
        },
        j = {
          ahorro: 'a',
          ingresos: 'i',
          deudas: 'd',
          ccaa: 'c',
          edad: 'e',
          interes: 't',
          agencia: 'ag',
          colchon: 'm',
          joven: 'j',
          numerosa: 'fn',
          discapacidad: 'ds',
        },
        x = {
          verde: { t: 'C\xf3moda', badge: 'badge-green' },
          ambar: { t: 'Justa', badge: 'badge-amber' },
          rojo: { t: 'Demasiado alta', badge: 'badge-red' },
        },
        b = (e) => `${Math.round(100 * e)}%`,
        g = (e, a = !1) => {
          let s = Number(
            (a ? e.replace(',', '.') : e.replace(/[.\s]/g, '').replace(',', '.')).trim(),
          );
          return Number.isFinite(s) && s >= 0 ? s : NaN;
        };
      function v(e) {
        if (e.joven || e.numerosa || e.discapacidad)
          return {
            menor35: 'si' === e.joven,
            familiaNumerosa: e.numerosa,
            discapacidad: e.discapacidad,
          };
      }
      let f = ['agencia', 'numerosa', 'discapacidad'],
        N = (e) => f.includes(e);
      function y(e) {
        return (0, r.jsxs)('div', {
          className: 'field',
          children: [
            (0, r.jsx)('label', { htmlFor: e.id, children: e.label }),
            (0, r.jsxs)('div', {
              className: 'affix',
              children: [
                (0, r.jsx)('input', {
                  id: e.id,
                  className: 'input',
                  inputMode: e.numeric ? 'numeric' : 'decimal',
                  autoComplete: 'off',
                  placeholder: e.placeholder,
                  value: e.value,
                  onChange: (a) => e.onChange(a.target.value),
                  'aria-describedby': e.hint ? `${e.id}-hint` : void 0,
                }),
                e.suf && (0, r.jsx)('span', { className: 'suf', children: e.suf }),
              ],
            }),
            e.hint &&
              (0, r.jsx)('span', { id: `${e.id}-hint`, className: 'hint', children: e.hint }),
          ],
        });
      }
      function I() {
        let e,
          [a, s] = (0, i.useState)(p),
          [n, f] = (0, i.useState)(!1),
          [I, C] = (0, i.useState)(!1),
          P = (e, a) => s((s) => ({ ...s, [e]: a }));
        (0, i.useEffect)(() => {
          let e = new URLSearchParams(window.location.search);
          if (!e.has('a')) return;
          let a = { ...p };
          (Object.keys(j).forEach((s) => {
            let r = e.get(j[s]);
            null !== r &&
              (N(s)
                ? (a[s] = '1' === r)
                : 'joven' === s
                  ? (a.joven = 'si' === r || 'no' === r ? r : '')
                  : (a[s] = r));
          }),
            s(a),
            f(!0));
        }, []);
        let E = (0, i.useMemo)(
            () =>
              (function (e) {
                if (!e.ahorro.trim() || !e.ingresos.trim() || !e.edad.trim()) return null;
                let a = {
                  ahorro: g(e.ahorro),
                  ingresosNetos: g(e.ingresos),
                  otrasDeudas: g(e.deudas || '0'),
                  ccaa: e.ccaa,
                  edad: g(e.edad),
                  tipoInteres: g(e.interes, !0) / 100,
                  conAgencia: e.agencia,
                  mesesColchon: g(e.colchon || String(c.RL)),
                  perfil: v(e),
                };
                return [a.ahorro, a.ingresosNetos, a.otrasDeudas, a.edad, a.tipoInteres].some(
                  Number.isNaN,
                ) ||
                  a.edad < 18 ||
                  a.edad > 90 ||
                  a.tipoInteres > 0.15
                  ? null
                  : a;
              })(a),
            [a],
          ),
          T = (0, i.useMemo)(() => (E ? (0, c.V0)(E) : null), [E]),
          k = l.VG.find((e) => e.id === a.ccaa);
        async function w() {
          let e = window.location.href,
            a = T
              ? `Mi presupuesto real para comprar casa: pisos de hasta ${(0, d.Fb)(T.precioRecomendado)} sin tocar mi colch\xf3n. Calcula el tuyo:`
              : '';
          try {
            navigator.share
              ? await navigator.share({ title: d.FB.nombre, text: a, url: e })
              : (await navigator.clipboard.writeText(e), C(!0));
          } catch {}
        }
        let F = T?.desglose,
          S = n && T && F;
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)(u.D, {}),
            (0, r.jsx)(m.W, {
              crumb: 'Mi presupuesto real',
              eyebrow: 'Gratis \xb7 sin registro',
              title: '\xbfCu\xe1nto piso te puedes permitir de verdad?',
              lead: 'No lo que te dice el banco: lo que puedes pagar con ITP, notar\xeda y entrada incluidos, una cuota que no te ahogue y tu colch\xf3n intacto.',
              pasos: [
                { label: 'Tus datos', estado: S ? 'done' : 'on' },
                { label: 'Tu presupuesto', estado: S ? 'on' : 'off' },
                { label: 'Analiza pisos', estado: 'off' },
              ],
            }),
            (0, r.jsxs)('div', {
              className: 'container app-layout',
              children: [
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsxs)('form', {
                      className: 'card',
                      onSubmit: function (e) {
                        if ((e.preventDefault(), !E)) return;
                        f(!0);
                        let s = new URLSearchParams();
                        (Object.keys(j).forEach((e) =>
                          s.set(j[e], N(e) ? (a[e] ? '1' : '0') : String(a[e])),
                        ),
                          window.history.replaceState(null, '', `?${s}`));
                        try {
                          (T &&
                            localStorage.setItem(
                              'pl_ahorro',
                              String(Math.round(T.ahorroDisponible)),
                            ),
                            localStorage.setItem('pl_interes', String(100 * E.tipoInteres)),
                            localStorage.setItem('pl_ingresos', String(E.ingresosNetos)),
                            (0, c.mY)(E));
                        } catch {}
                        requestAnimationFrame(() =>
                          document
                            .getElementById('resultado')
                            ?.scrollIntoView({ behavior: 'smooth' }),
                        );
                      },
                      children: [
                        (0, r.jsxs)('h2', {
                          className: 'form-section-title',
                          children: [
                            (0, r.jsx)('span', { className: 'n', children: '1' }),
                            ' Tu situaci\xf3n',
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'form-grid',
                          children: [
                            (0, r.jsx)(y, {
                              id: 'ahorro',
                              label: 'Ahorro total',
                              hint: 'Todo lo que tienes ahorrado. Apartamos tu colch\xf3n.',
                              placeholder: '60.000',
                              suf: '€',
                              value: a.ahorro,
                              onChange: (e) => P('ahorro', e),
                            }),
                            (0, r.jsx)(y, {
                              id: 'ingresos',
                              label: 'Ingresos netos al mes',
                              hint: 'Del hogar: suma los de quien vaya a firmar.',
                              placeholder: '3.200',
                              suf: '€',
                              value: a.ingresos,
                              onChange: (e) => P('ingresos', e),
                            }),
                            (0, r.jsx)(y, {
                              id: 'deudas',
                              label: 'Otros pr\xe9stamos al mes',
                              hint: 'Coche, consumo, tarjetas. 0 si no tienes.',
                              suf: '€',
                              value: a.deudas,
                              onChange: (e) => P('deudas', e),
                            }),
                            (0, r.jsx)(y, {
                              id: 'edad',
                              label: 'Tu edad',
                              hint: 'Del titular m\xe1s mayor. Marca el plazo m\xe1ximo.',
                              suf: 'a\xf1os',
                              numeric: !0,
                              value: a.edad,
                              onChange: (e) => P('edad', e),
                            }),
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'field',
                          style: { marginTop: 18 },
                          children: [
                            (0, r.jsxs)('div', {
                              className: 'range-row',
                              children: [
                                (0, r.jsx)('label', {
                                  htmlFor: 'colchon',
                                  children: 'Colch\xf3n de seguridad que no tocas',
                                }),
                                (0, r.jsxs)('output', {
                                  htmlFor: 'colchon',
                                  children: [a.colchon, ' meses'],
                                }),
                              ],
                            }),
                            (0, r.jsx)('input', {
                              id: 'colchon',
                              type: 'range',
                              className: 'range',
                              min: c.yq,
                              max: c.gq,
                              step: 1,
                              value: a.colchon,
                              onChange: (e) => P('colchon', e.target.value),
                              'aria-describedby': 'colchon-hint',
                            }),
                            (0, r.jsxs)('span', {
                              id: 'colchon-hint',
                              className: 'hint',
                              children: [
                                g(a.ingresos) > 0
                                  ? `${(0, d.Fb)(g(a.ingresos) * Number(a.colchon))} reservados para imprevistos. `
                                  : '',
                                'Recomendamos 6 meses de ingresos; m\xe1s si tu trabajo es inestable.',
                              ],
                            }),
                          ],
                        }),
                        (0, r.jsx)('hr', { className: 'divider' }),
                        (0, r.jsxs)('h2', {
                          className: 'form-section-title',
                          children: [
                            (0, r.jsx)('span', { className: 'n', children: '2' }),
                            ' El piso que buscas',
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'form-grid',
                          children: [
                            (0, r.jsxs)('div', {
                              className: 'field',
                              children: [
                                (0, r.jsx)('label', {
                                  htmlFor: 'ccaa',
                                  children: 'Comunidad aut\xf3noma',
                                }),
                                (0, r.jsx)('select', {
                                  id: 'ccaa',
                                  className: 'input',
                                  value: a.ccaa,
                                  onChange: (e) => P('ccaa', e.target.value),
                                  children: l.VG.map((e) =>
                                    (0, r.jsx)('option', { value: e.id, children: e.nombre }, e.id),
                                  ),
                                }),
                                (0, r.jsxs)('span', {
                                  className: 'hint',
                                  children: [
                                    'ITP general: ',
                                    k ? `${(100 * k.itp).toLocaleString('es-ES')}%` : '—',
                                  ],
                                }),
                              ],
                            }),
                            (0, r.jsx)(y, {
                              id: 'interes',
                              label: 'Tipo de inter\xe9s de la hipoteca',
                              hint: '3% es una referencia razonable hoy.',
                              suf: '%',
                              value: a.interes,
                              onChange: (e) => P('interes', e),
                            }),
                          ],
                        }),
                        (0, r.jsxs)('label', {
                          className: 'check',
                          style: { marginTop: 8 },
                          children: [
                            (0, r.jsx)('input', {
                              type: 'checkbox',
                              checked: a.agencia,
                              onChange: (e) => P('agencia', e.target.checked),
                            }),
                            (0, r.jsx)('span', {
                              children:
                                'Los pisos que miro cobran honorarios de agencia al comprador (3% + IVA)',
                            }),
                          ],
                        }),
                        (0, r.jsxs)('fieldset', {
                          className: 'field',
                          style: { marginTop: 14, border: 0, padding: 0 },
                          'aria-describedby': 'joven-hint',
                          children: [
                            (0, r.jsx)('legend', {
                              className: 'sr-only',
                              children: 'ITP reducido',
                            }),
                            (0, r.jsxs)('div', {
                              className: 'perfil-row',
                              role: 'group',
                              'aria-label': '\xbfTienes menos de 35 a\xf1os?',
                              children: [
                                (0, r.jsx)('span', { children: '\xbfTienes menos de 35 a\xf1os?' }),
                                ['si', 'no'].map((e) =>
                                  (0, r.jsx)(
                                    'button',
                                    {
                                      type: 'button',
                                      className: 'choice',
                                      'aria-pressed': a.joven === e,
                                      onClick: () => P('joven', a.joven === e ? '' : e),
                                      children: 'si' === e ? 'S\xed' : 'No',
                                    },
                                    e,
                                  ),
                                ),
                              ],
                            }),
                            (0, r.jsxs)('div', {
                              className: 'perfil-extra',
                              children: [
                                (0, r.jsxs)('label', {
                                  className: 'check-pill',
                                  children: [
                                    (0, r.jsx)('input', {
                                      type: 'checkbox',
                                      checked: a.numerosa,
                                      onChange: (e) => P('numerosa', e.target.checked),
                                    }),
                                    ' Familia numerosa',
                                  ],
                                }),
                                (0, r.jsxs)('label', {
                                  className: 'check-pill',
                                  children: [
                                    (0, r.jsx)('input', {
                                      type: 'checkbox',
                                      checked: a.discapacidad,
                                      onChange: (e) => P('discapacidad', e.target.checked),
                                    }),
                                    ' Discapacidad reconocida',
                                  ],
                                }),
                              ],
                            }),
                            (0, r.jsx)('span', {
                              id: 'joven-hint',
                              className: 'hint',
                              children: v(a)
                                ? (0, l.Th)(a.ccaa, v(a))
                                  ? `En ${k?.nombre ?? 'tu comunidad'} puede tocarte un ITP reducido: te lo aplicamos si el precio y tu renta encajan.`
                                  : k?.pendiente
                                    ? `A\xfan no hemos verificado los tipos reducidos de ${k?.nombre ?? 'tu comunidad'}: usamos el general.`
                                    : `En ${k?.nombre ?? 'tu comunidad'} no hay tipo reducido para tu caso: usamos el general.`
                                : 'Algunas comunidades bajan el ITP a j\xf3venes y familias. Sin contestar, usamos el tipo general.',
                            }),
                          ],
                        }),
                        (0, r.jsxs)('button', {
                          type: 'submit',
                          className: 'btn btn-lg btn-primary',
                          style: { marginTop: 12, width: '100%' },
                          disabled: !E,
                          children: [
                            'Ver mi presupuesto real ',
                            (0, r.jsx)(t.I, { name: 'arrow', size: 18, className: 'icon-move' }),
                          ],
                        }),
                        !E &&
                          (a.ahorro || a.ingresos) &&
                          (0, r.jsx)('p', {
                            className: 'small muted',
                            style: { marginTop: 10, marginBottom: 0 },
                            children:
                              'Rellena ahorro, ingresos y edad con n\xfameros para calcular.',
                          }),
                      ],
                    }),
                    S &&
                      (0, r.jsx)('div', {
                        id: 'resultado',
                        className: 'report-stack',
                        'aria-live': 'polite',
                        children: T.ok
                          ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsxs)('div', {
                                  className: 'result-hero',
                                  children: [
                                    (0, r.jsx)('div', {
                                      className: 'k',
                                      children: 'Precio recomendado',
                                    }),
                                    (0, r.jsx)('div', {
                                      className: 'big',
                                      children: (0, d.Fb)(T.precioRecomendado),
                                    }),
                                    (0, r.jsx)('p', {
                                      className: 'result-why',
                                      children: T.explicacion,
                                    }),
                                    (0, r.jsxs)('div', {
                                      className: 'result-sub',
                                      children: [
                                        (0, r.jsxs)('div', {
                                          children: [
                                            'Dinero el d\xeda de la firma',
                                            (0, r.jsx)('b', {
                                              children: (0, d.Fb)(F.ahorroNecesario),
                                            }),
                                          ],
                                        }),
                                        (0, r.jsxs)('div', {
                                          children: [
                                            'Cuota al mes',
                                            (0, r.jsxs)('b', {
                                              children: [
                                                (0, d.Fb)(F.cuota),
                                                ' \xb7 ',
                                                b(F.esfuerzo),
                                                ' de tus ingresos',
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    T.precioMaximo > T.precioRecomendado &&
                                      (0, r.jsxs)('p', {
                                        className: 'result-max',
                                        children: [
                                          (0, r.jsx)(t.I, { name: 'alert', size: 16 }),
                                          (0, r.jsxs)('span', {
                                            children: [
                                              'M\xe1ximo absoluto: ',
                                              (0, d.Fb)(T.precioMaximo),
                                              ', con la cuota al ',
                                              b(T.desgloseMaximo.esfuerzo),
                                              '. Es lo que podr\xeda aprobar un banco, no lo que te recomendamos.',
                                            ],
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                (0, r.jsxs)('div', {
                                  className: 'grid-2',
                                  children: [
                                    (0, r.jsxs)('section', {
                                      className: 'firma',
                                      'aria-labelledby': 'firma-t',
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'firma-k',
                                          id: 'firma-t',
                                          children: 'Dinero que necesitas el d\xeda de la firma',
                                        }),
                                        (0, r.jsx)('div', {
                                          className: 'firma-big',
                                          children: (0, d.Fb)(F.ahorroNecesario),
                                        }),
                                        (0, r.jsx)('table', {
                                          className: 'table',
                                          children: (0, r.jsxs)('tbody', {
                                            children: [
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsxs)('td', {
                                                    children: [
                                                      'Entrada',
                                                      (0, r.jsxs)('small', {
                                                        children: [
                                                          b(F.entrada / Math.max(1, F.precio)),
                                                          ' del precio de ',
                                                          (0, d.Fb)(F.precio),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  (0, r.jsx)('td', {
                                                    children: (0, d.Fb)(F.entrada),
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsxs)('td', {
                                                    children: [
                                                      'ITP',
                                                      (0, r.jsxs)('small', {
                                                        children: [
                                                          (
                                                            Math.round(1e3 * T.tipoItp) / 10
                                                          ).toLocaleString('es-ES'),
                                                          '% en ',
                                                          k?.nombre ?? 'tu comunidad',
                                                          T.itp.reduccion ? ' (reducido)' : '',
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  (0, r.jsx)('td', { children: (0, d.Fb)(F.itp) }),
                                                ],
                                              }),
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsxs)('td', {
                                                    children: [
                                                      'Notar\xeda, registro, gestor\xeda y tasaci\xf3n',
                                                      (0, r.jsx)('small', {
                                                        children: 'Estimaci\xf3n',
                                                      }),
                                                    ],
                                                  }),
                                                  (0, r.jsx)('td', {
                                                    children: (0, d.Fb)(F.gastos),
                                                  }),
                                                ],
                                              }),
                                              a.agencia &&
                                                (0, r.jsxs)('tr', {
                                                  children: [
                                                    (0, r.jsxs)('td', {
                                                      children: [
                                                        'Agencia',
                                                        (0, r.jsx)('small', {
                                                          children: '3% + IVA',
                                                        }),
                                                      ],
                                                    }),
                                                    (0, r.jsx)('td', {
                                                      children: (0, d.Fb)(F.agencia),
                                                    }),
                                                  ],
                                                }),
                                              (0, r.jsxs)('tr', {
                                                className: 'total',
                                                children: [
                                                  (0, r.jsx)('td', {
                                                    children: 'Total el d\xeda de la firma',
                                                  }),
                                                  (0, r.jsx)('td', {
                                                    children: (0, d.Fb)(F.ahorroNecesario),
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                        (0, r.jsx)(h.K, { itp: T.itp, conPerfil: !!E?.perfil }),
                                        (0, r.jsxs)('div', {
                                          className: 'firma-colchon',
                                          children: [
                                            (0, r.jsx)('span', {
                                              children: 'Colch\xf3n que te queda',
                                            }),
                                            (0, r.jsx)('b', {
                                              children: (0, d.Fb)(T.colchonRestante),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, r.jsxs)('section', {
                                      className: 'card cuota-card',
                                      'aria-labelledby': 'cuota-t',
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'firma-k',
                                          id: 'cuota-t',
                                          children: 'Tu cuota al mes',
                                        }),
                                        (0, r.jsxs)('div', {
                                          className: 'cuota-big',
                                          children: [
                                            (0, r.jsx)('b', { children: (0, d.Fb)(F.cuota) }),
                                            (0, r.jsxs)('span', {
                                              className: `badge ${x[T.semaforo].badge}`,
                                              children: [x[T.semaforo].t, ' \xb7 ', b(F.esfuerzo)],
                                            }),
                                          ],
                                        }),
                                        (0, r.jsxs)('div', {
                                          className: 'semaforo',
                                          role: 'img',
                                          'aria-label': `Cuota${'0' !== a.deudas ? ' m\xe1s deudas' : ''}: ${b(F.esfuerzo)} de tus ingresos. Verde hasta 30%, \xe1mbar hasta 35%.`,
                                          children: [
                                            (0, r.jsx)('i', { className: 's-v' }),
                                            (0, r.jsx)('i', { className: 's-a' }),
                                            (0, r.jsx)('i', { className: 's-r' }),
                                            (0, r.jsx)('span', {
                                              className: 's-pin',
                                              style: {
                                                left:
                                                  ((e = F.esfuerzo),
                                                  `${Math.max(0, Math.min(100, (e / 0.5) * 100))}%`),
                                              },
                                            }),
                                          ],
                                        }),
                                        (0, r.jsxs)('div', {
                                          className: 'semaforo-scale',
                                          'aria-hidden': 'true',
                                          children: [
                                            (0, r.jsx)('span', {
                                              style: { left: 0 },
                                              children: '0%',
                                            }),
                                            (0, r.jsx)('span', {
                                              style: { left: '60%' },
                                              children: '30%',
                                            }),
                                            (0, r.jsx)('span', {
                                              style: { left: '70%' },
                                              children: '35%',
                                            }),
                                            (0, r.jsx)('span', {
                                              style: { right: 0 },
                                              children: '50%',
                                            }),
                                          ],
                                        }),
                                        (0, r.jsx)('table', {
                                          className: 'table',
                                          style: { marginTop: 12 },
                                          children: (0, r.jsxs)('tbody', {
                                            children: [
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsxs)('td', {
                                                    children: ['Hipoteca a ', T.plazo, ' a\xf1os'],
                                                  }),
                                                  (0, r.jsx)('td', {
                                                    children: (0, d.Fb)(F.hipoteca),
                                                  }),
                                                ],
                                              }),
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsx)('td', {
                                                    children: 'Comunidad, IBI y seguros (est.)',
                                                  }),
                                                  (0, r.jsxs)('td', {
                                                    children: [(0, d.Fb)(F.costesFijos), '/mes'],
                                                  }),
                                                ],
                                              }),
                                              E &&
                                                E.otrasDeudas > 0 &&
                                                (0, r.jsxs)('tr', {
                                                  children: [
                                                    (0, r.jsx)('td', {
                                                      children: 'Otros pr\xe9stamos',
                                                    }),
                                                    (0, r.jsxs)('td', {
                                                      children: [(0, d.Fb)(E.otrasDeudas), '/mes'],
                                                    }),
                                                  ],
                                                }),
                                              (0, r.jsxs)('tr', {
                                                className: 'total',
                                                children: [
                                                  (0, r.jsx)('td', {
                                                    children: 'Total vivienda y deudas',
                                                  }),
                                                  (0, r.jsxs)('td', {
                                                    className:
                                                      F.esfuerzoTotal <= 0.4 + 1e-9
                                                        ? 'tone-verde'
                                                        : 'tone-rojo',
                                                    children: [
                                                      b(F.esfuerzoTotal),
                                                      ' ',
                                                      (0, r.jsx)('span', {
                                                        className: 'xsmall muted',
                                                        children: '/ 40%',
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, r.jsx)('ul', {
                                  className: 'avisos',
                                  'aria-label': 'Avisos',
                                  children: T.avisos.map((e, a) =>
                                    (0, r.jsxs)(
                                      'li',
                                      {
                                        className: a < 2 ? 'ok' : '',
                                        children: [
                                          (0, r.jsx)(t.I, {
                                            name: a < 2 ? 'shield' : 'alert',
                                            size: 20,
                                          }),
                                          (0, r.jsx)('span', { children: e }),
                                        ],
                                      },
                                      a,
                                    ),
                                  ),
                                }),
                                (0, r.jsxs)('div', {
                                  className: 'notice',
                                  children: [
                                    (0, r.jsx)(t.I, { name: 'info', size: 20 }),
                                    (0, r.jsxs)('span', {
                                      children: [
                                        (0, r.jsx)('strong', {
                                          children: 'Dos cosas antes de enamorarte de un piso:',
                                        }),
                                        ' si el banco tasa por debajo del precio, la diferencia sale de tu bolsillo; y el ITP reducido depende del precio de cada piso. En cada an\xe1lisis te decimos si te lo puedes permitir.',
                                      ],
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)('div', {
                                  className: 'cta-band',
                                  style: {
                                    borderRadius: 'var(--radius)',
                                    padding: 'clamp(24px, 4vw, 40px)',
                                  },
                                  children: [
                                    (0, r.jsx)('h2', {
                                      style: { fontSize: '1.5rem' },
                                      children: '\xbfYa tienes un piso en mente?',
                                    }),
                                    (0, r.jsx)('p', {
                                      children:
                                        'Pega el anuncio y descubre si el precio es justo, qu\xe9 riesgos tiene y cu\xe1nto ofrecer. Usaremos tu ahorro para decirte si te llega.',
                                    }),
                                    (0, r.jsx)('div', {
                                      className: 'btn-row',
                                      children: (0, r.jsxs)(o(), {
                                        href: '/analizar',
                                        className: 'btn btn-lg btn-light',
                                        children: [
                                          'Analiza un piso ',
                                          (0, r.jsx)(t.I, {
                                            name: 'arrow',
                                            size: 18,
                                            className: 'icon-move',
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                }),
                                (0, r.jsx)('div', {
                                  className: 'actions-bar',
                                  children: (0, r.jsxs)('button', {
                                    type: 'button',
                                    className: 'btn btn-secondary',
                                    onClick: w,
                                    children: [
                                      (0, r.jsx)(t.I, { name: I ? 'check' : 'share', size: 18 }),
                                      I ? 'Enlace copiado' : 'Compartir con tu pareja o familia',
                                    ],
                                  }),
                                }),
                                (0, r.jsxs)('p', {
                                  className: 'disclaimer',
                                  children: [
                                    'Estimaci\xf3n orientativa, no una oferta de financiaci\xf3n. Reservamos un colch\xf3n de ',
                                    T.mesesColchon,
                                    ' meses de ingresos, recomendamos cuota m\xe1s deudas ≤ 30% de los ingresos netos (m\xe1ximo 35%, criterio habitual de la banca) y nunca m\xe1s del 40% sumando comunidad, IBI y seguros (estimados en 75 €/mes + 0,4% anual del precio). Hipoteca hasta el 80% del precio, plazo hasta los 75 a\xf1os (m\xe1x. 30) y tipo general del ITP de cada comunidad, o el reducido si lo indicas y cumples los l\xedmites de precio y renta que podemos comprobar. Confirma siempre las condiciones con tu banco y tu gestor.',
                                  ],
                                }),
                              ],
                            })
                          : (0, r.jsxs)('div', {
                              className: 'verdict v-rojo',
                              children: [
                                (0, r.jsxs)('div', {
                                  className: 'verdict-head',
                                  children: [
                                    (0, r.jsx)('span', {
                                      className: 'verdict-icon',
                                      children: (0, r.jsx)(t.I, { name: 'stop', size: 24 }),
                                    }),
                                    (0, r.jsxs)('div', {
                                      children: [
                                        (0, r.jsx)('div', {
                                          className: 'verdict-k',
                                          children: 'Resultado',
                                        }),
                                        (0, r.jsx)('div', {
                                          className: 'verdict-t',
                                          children: 'A\xfan no salen los n\xfameros',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)('p', {
                                  children: [
                                    T.motivo,
                                    ' Prueba a sumar los ingresos de otra persona que firme, reducir deudas o seguir ahorrando.',
                                  ],
                                }),
                              ],
                            }),
                      }),
                  ],
                }),
                (0, r.jsxs)('aside', {
                  className: 'aside aside-sticky',
                  children: [
                    (0, r.jsxs)('div', {
                      className: 'card',
                      children: [
                        (0, r.jsxs)('h3', {
                          children: [
                            (0, r.jsx)(t.I, { name: 'list', size: 20 }),
                            ' Qu\xe9 incluye el c\xe1lculo',
                          ],
                        }),
                        (0, r.jsxs)('ul', {
                          children: [
                            (0, r.jsx)('li', {
                              children:
                                'Colch\xf3n de seguridad intacto (6 meses de ingresos por defecto).',
                            }),
                            (0, r.jsx)('li', {
                              children: 'Entrada del 20%: los bancos financian el 80% del precio.',
                            }),
                            (0, r.jsx)('li', {
                              children:
                                'ITP de tu comunidad, notar\xeda, registro, gestor\xeda y tasaci\xf3n.',
                            }),
                            (0, r.jsx)('li', {
                              children: 'Cuota recomendada ≤ 30% de tus ingresos; m\xe1ximo 35%.',
                            }),
                            (0, r.jsx)('li', {
                              children:
                                'Nunca m\xe1s del 40% con comunidad, IBI, seguros y otras deudas.',
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'note-privacy',
                      children: [
                        (0, r.jsx)(t.I, { name: 'lock', size: 18 }),
                        (0, r.jsx)('span', {
                          children:
                            'El c\xe1lculo se hace en tu navegador. No guardamos tus ingresos ni tus ahorros.',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 8441, 4197, 7358], () => e((e.s = 3888))), (_N_E = e.O()));
  },
]);
