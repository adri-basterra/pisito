(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4466],
  {
    1817: (a, e, s) => {
      'use strict';
      s.d(e, { t: () => n });
      var i = s(5155),
        r = s(9977),
        o = s(3956);
      function n({ className: a = '' }) {
        return (0, i.jsxs)('p', {
          className: `lp-sello ${a}`,
          children: [(0, i.jsx)(r.I, { name: 'shield', size: 16 }), ' ', o.vx.sello],
        });
      }
    },
    3812: (a, e, s) => {
      'use strict';
      s.d(e, { Inicio: () => q });
      var i = s(5155),
        r = s(2115),
        o = s(2619),
        n = s.n(o),
        l = s(9977),
        t = s(5690),
        c = s(63);
      function d() {
        let a = (0, c.useRouter)(),
          [e, s] = (0, r.useState)(''),
          [o, n] = (0, r.useState)(''),
          t = (e) => {
            let a = encodeURIComponent((e.match(/https?:\/\/\S+/i)?.[0] ?? e).trim());
            window.location.assign(
              window.PISITO_BASE
                ? window.PISITO_BASE + `analizar/?url=${a}`
                : `/analizar.html?url=${a}`,
            );
          };
        async function d() {
          n('');
          try {
            let a = await navigator.clipboard.readText();
            /https?:\/\//i.test(a)
              ? t(a)
              : n(
                  'No hay ning\xfan enlace copiado. En Idealista o Fotocasa pulsa Compartir → Copiar enlace.',
                );
          } catch {
            (n('Tu m\xf3vil no nos deja leerlo: mant\xe9n pulsado el campo y elige \xabPegar\xbb.'),
              document.getElementById('pa-url')?.focus());
          }
        }
        return (0, i.jsxs)('form', {
          className: 'pa',
          onSubmit: (a) => {
            (a.preventDefault(),
              /https?:\/\//i.test(e)
                ? t(e)
                : n('Pega el enlace completo del anuncio (empieza por https://).'));
          },
          children: [
            (0, i.jsx)('label', {
              htmlFor: 'pa-url',
              className: 'pa-t',
              children: 'Analiza un piso',
            }),
            (0, i.jsxs)('div', {
              className: 'pa-fila',
              children: [
                (0, i.jsx)('input', {
                  id: 'pa-url',
                  className: 'input',
                  type: 'url',
                  inputMode: 'url',
                  autoComplete: 'off',
                  placeholder: 'Enlace de Idealista, Fotocasa…',
                  value: e,
                  onChange: (a) => s(a.target.value),
                }),
                e.trim()
                  ? (0, i.jsx)('button', {
                      type: 'submit',
                      className: 'btn btn-primary',
                      children: 'Analizar',
                    })
                  : (0, i.jsxs)('button', {
                      type: 'button',
                      className: 'btn btn-primary',
                      onClick: d,
                      children: [(0, i.jsx)(l.I, { name: 'paste', size: 18 }), ' Pegar'],
                    }),
              ],
            }),
            (0, i.jsx)('p', {
              className: o ? 'pa-aviso' : 'pa-pista',
              role: o ? 'alert' : void 0,
              children: o || 'En el anuncio: Compartir → Copiar enlace. Luego pulsa \xabPegar\xbb.',
            }),
          ],
        });
      }
      var u = s(2357),
        p = s(5193),
        m = s(4225),
        h = s(7972),
        b = s(8743),
        g = s(258),
        j = s(9463),
        f = s(4609),
        x = s(8913),
        y = s(9672),
        v = s(1817),
        N = s(3956),
        E = s(8403);
      function z() {
        let [a, e] = (0, r.useState)(!1),
          [s, o] = (0, r.useState)(null),
          [n, l] = (0, r.useState)(''),
          [t, c] = (0, r.useState)(!1);
        function d() {
          try {
            localStorage.setItem('pc-encuesta', '1');
          } catch {}
        }
        async function u() {
          s &&
            (await fetch('/api/opinion', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ tipo: 'encuesta', respuesta: s, texto: n || null }),
            }).catch(() => null),
            d(),
            c(!0));
        }
        return ((0, r.useEffect)(() => {
          let a = !1;
          try {
            a = '1' === localStorage.getItem('pc-encuesta');
          } catch {}
          a ||
            fetch('/api/opinion', { cache: 'no-store' })
              .then((a) => a.json())
              .then((a) => e(!!a?.encuesta))
              .catch(() => {});
        }, []),
        a)
          ? t
            ? (0, i.jsxs)('div', {
                className: 'enc card',
                role: 'status',
                children: [
                  (0, i.jsx)('b', { children: '\xa1Gracias!' }),
                  ' Lo leemos todo y nos ayuda a decidir qu\xe9 mejorar.',
                ],
              })
            : (0, i.jsxs)('section', {
                className: 'enc card',
                'aria-labelledby': 'enc-t',
                children: [
                  (0, i.jsx)('p', { id: 'enc-t', className: 'enc-t', children: E.OU }),
                  (0, i.jsx)('div', {
                    className: 'mb-opciones',
                    role: 'radiogroup',
                    'aria-labelledby': 'enc-t',
                    children: E.z8.map((a) =>
                      (0, i.jsx)(
                        'button',
                        {
                          type: 'button',
                          role: 'radio',
                          'aria-checked': s === a.id,
                          onClick: () => o(a.id),
                          children: a.t,
                        },
                        a.id,
                      ),
                    ),
                  }),
                  s &&
                    (0, i.jsx)('textarea', {
                      className: 'input',
                      rows: 2,
                      maxLength: 600,
                      placeholder: '\xbfQu\xe9 es lo que m\xe1s te ha servido? (opcional)',
                      value: n,
                      onChange: (a) => l(a.target.value),
                    }),
                  (0, i.jsxs)('div', {
                    className: 'mb-acc',
                    children: [
                      (0, i.jsx)('button', {
                        type: 'button',
                        className: 'btn btn-sm btn-primary',
                        disabled: !s,
                        onClick: u,
                        children: 'Enviar',
                      }),
                      (0, i.jsx)('button', {
                        type: 'button',
                        className: 'btn btn-sm btn-ghost',
                        onClick: () => {
                          (d(), e(!1));
                        },
                        children: 'Ahora no',
                      }),
                    ],
                  }),
                ],
              })
          : null;
      }
      function S({ pisos: a }) {
        let e = (function (a) {
            let e = a.some(
                (a) =>
                  a.piso.obra ||
                  a.piso.zona ||
                  null != a.comprador.financiacion ||
                  Object.keys(a.piso.arreglos ?? {}).length,
              ),
              s = a.some((e) => (0, j.zF)(e.piso, a, e.clave).length >= 2),
              i = a[0],
              r = i ? `/mis-pisos/piso?id=${i.id}` : '/analizar';
            return [
              {
                id: 'analiza',
                t: 'Analiza tu primer piso',
                d: 'Pega el enlace del anuncio: en un minuto sabes cu\xe1nto ofrecer.',
                href: '/analizar',
                hecho: a.length > 0,
              },
              {
                id: 'ajusta',
                t: 'Ajusta su estado, el barrio y tu hipoteca',
                d: 'Lo que no dice el anuncio cambia tu oferta en miles de euros.',
                href: r,
                hecho: e,
              },
              {
                id: 'zona',
                t: 'Guarda 3 pisos de la misma zona',
                d: 'As\xed comparamos con tu barrio, no con la media de todo el municipio.',
                href: '/analizar',
                hecho: s,
              },
              {
                id: 'catastro',
                t: 'Compru\xe9balo en el Catastro',
                d: 'Si el anuncio infla los metros, tu oferta baja.',
                href: i ? `${r}#catastro` : '/analizar',
                hecho: a.some((a) => a.piso.catastro),
              },
              {
                id: 'oferta',
                t: 'Apunta tu primera oferta',
                d: 'Te decimos qu\xe9 responder a cada contraoferta hasta cerrar.',
                href: r,
                hecho: a.some((a) => a.negociacion?.movs?.some((a) => 'yo' === a.quien)),
              },
            ];
          })(a),
          s = e.filter((a) => a.hecho).length;
        if (s === e.length) return null;
        let r = e.find((a) => !a.hecho);
        return (0, i.jsxs)('section', {
          className: 'pp card',
          'aria-labelledby': 'pp-t',
          children: [
            (0, i.jsxs)('div', {
              className: 'pp-cab',
              children: [
                (0, i.jsx)('h2', { id: 'pp-t', children: 'Primeros pasos' }),
                (0, i.jsxs)('span', { children: [s, ' de ', e.length] }),
              ],
            }),
            (0, i.jsx)('div', {
              className: 'pp-barra',
              'aria-hidden': 'true',
              children: (0, i.jsx)('i', { style: { width: `${(s / e.length) * 100}%` } }),
            }),
            (0, i.jsx)('ol', {
              className: 'pp-lista',
              children: e.map((a) =>
                (0, i.jsx)(
                  'li',
                  {
                    className: a.hecho ? 'hecho' : a.id === r.id ? 'sig' : '',
                    children: (0, i.jsxs)(n(), {
                      href: a.href,
                      children: [
                        (0, i.jsx)('span', {
                          className: 'pp-check',
                          'aria-hidden': 'true',
                          children: a.hecho
                            ? (0, i.jsx)(l.I, { name: 'check', size: 14, stroke: 3 })
                            : null,
                        }),
                        (0, i.jsxs)('span', {
                          children: [
                            (0, i.jsx)('b', { children: a.t }),
                            a.id === r.id && (0, i.jsx)('small', { children: a.d }),
                          ],
                        }),
                        !a.hecho && (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                      ],
                    }),
                  },
                  a.id,
                ),
              ),
            }),
          ],
        });
      }
      function P({ g: a }) {
        let e = (0, j.qs)(a),
          s = a.estado ?? 'interesa',
          r = e?.referencia,
          o = r ? Math.round(100 * r.pct) : null,
          l = (0, f.BO)(a.piso),
          t = l.filter((e) => a.visita?.[e.id]).length,
          c = l.filter((e) => a.visita?.[e.id] === 'ojo').length,
          d = p.T[e?.veredicto ?? a.veredicto],
          u =
            [
              a.piso.municipio,
              a.piso.m2 ? `${a.piso.m2} m\xb2` : null,
              a.piso.habitaciones ? `${a.piso.habitaciones} hab.` : null,
            ]
              .filter(Boolean)
              .join(' \xb7 ') || a.titulo;
        return (0, i.jsx)('li', {
          children: (0, i.jsxs)(n(), {
            href: `/mis-pisos/piso?id=${a.id}`,
            className: `ip e-${s}`,
            children: [
              (0, i.jsxs)('span', {
                className: 'ip-main',
                children: [
                  (0, i.jsx)('b', { children: u }),
                  (0, i.jsxs)('span', {
                    className: 'ip-sub',
                    children: [
                      (0, x.Fb)(a.precio),
                      null !== o && Math.abs(o) >= 3
                        ? (0, i.jsx)('em', {
                            className: o > 0 ? 'caro' : 'barato',
                            children: o > 0 ? `${o} % caro` : `${-o} % barato`,
                          })
                        : null !== o
                          ? (0, i.jsx)('em', { children: 'en precio' })
                          : null,
                    ],
                  }),
                  (0, i.jsxs)('span', {
                    className: 'ip-est',
                    children: [
                      (0, i.jsx)('span', {
                        className: `mp-estado e-${s}`,
                        children: j.SE.find((a) => a.id === s)?.t ?? 'Estado personalizado',
                      }),
                      t > 0 &&
                        (0, i.jsxs)('span', {
                          className: 'ip-vis',
                          children: ['Visita ', t, '/', l.length, c ? ` \xb7 ${c} ojo` : ''],
                        }),
                    ],
                  }),
                ],
              }),
              (0, i.jsx)('span', { className: `badge ${d.badge}`, children: d.t }),
            ],
          }),
        });
      }
      let C = [
        ['search', 'Cu\xe1nto ofrecer por cada piso, con argumentos en euros'],
        ['message', 'Qu\xe9 responder a cada contraoferta, hasta cerrar'],
        ['check', 'Metros y uso comprobados en el Catastro'],
        ['list', 'Tu hipoteca m\xe1s barata, con seguros incluidos'],
        ['file', 'Tus arras revisadas antes de pagar la se\xf1al'],
      ];
      function q() {
        let [a, e] = (0, r.useState)(!1),
          [s, o] = (0, r.useState)(!1),
          [c, p] = (0, r.useState)(null),
          [f, x] = (0, r.useState)(new Set()),
          [E, q] = (0, r.useState)([]);
        (0, r.useEffect)(() => {
          let a = () => {
            (o('gratis' !== (0, m.A7)()), p((0, b.ll)()), x((0, b.hl)()), q((0, j.p0)()));
          };
          (a(), e(!0));
          let s = [m.B$, g.D, g._G, j.vl];
          for (let e of s) window.addEventListener(e, a);
          return () => {
            for (let e of s) window.removeEventListener(e, a);
          };
        }, []);
        let M = (0, r.useMemo)(() => (c ? (0, h.iu)(c.perfil) : null), [c]),
          I = (0, r.useMemo)(() => new Set(c?.hechos ?? []), [c]),
          w = M && c ? (0, h.SG)(M, I, (0, h.N1)(c.perfil.fase)) : null,
          L = y._D.find((a) => !f.has(a.id)),
          A = E.filter((a) => (a.estado ?? 'interesa') !== 'descartado');
        return a
          ? s
            ? (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(t.D, {}),
                  (0, i.jsx)('section', {
                    className: 'section ini',
                    children: (0, i.jsxs)('div', {
                      className: 'container narrow',
                      children: [
                        (0, i.jsx)(z, {}),
                        (0, i.jsx)(d, {}),
                        (0, i.jsx)(S, { pisos: E }),
                        (0, i.jsxs)('div', {
                          className: 'ini-cab',
                          children: [
                            (0, i.jsxs)('h2', {
                              children: [
                                'Tus pisos ',
                                A.length > 0 && (0, i.jsx)('small', { children: A.length }),
                              ],
                            }),
                            E.length > 0 &&
                              (0, i.jsxs)(n(), {
                                href: '/mis-pisos',
                                className: 'mc-link',
                                children: [
                                  'Ver todos ',
                                  (0, i.jsx)(l.I, { name: 'arrow', size: 14 }),
                                ],
                              }),
                          ],
                        }),
                        A.length
                          ? (0, i.jsx)('ul', {
                              className: 'ip-lista',
                              children: A.slice(0, 5).map((a) => (0, i.jsx)(P, { g: a }, a.id)),
                            })
                          : (0, i.jsxs)('div', {
                              className: 'ip-vacio',
                              children: [
                                (0, i.jsx)('b', {
                                  children: 'Aqu\xed ver\xe1s c\xf3mo van tus pisos',
                                }),
                                (0, i.jsx)('p', {
                                  children:
                                    'Cada anuncio que pegues se guarda aqu\xed: si est\xe1 caro, su estado y tu visita.',
                                }),
                              ],
                            }),
                        A.length > 5 &&
                          (0, i.jsxs)(n(), {
                            href: '/mis-pisos',
                            className: 'mc-link',
                            children: [
                              'Ver los ',
                              A.length,
                              ' pisos ',
                              (0, i.jsx)(l.I, { name: 'arrow', size: 14 }),
                            ],
                          }),
                        (0, i.jsxs)('div', {
                          className: 'ini-mas',
                          children: [
                            c
                              ? w
                                ? (0, i.jsxs)(n(), {
                                    href: w.tarea.href ?? '/mi-compra',
                                    className: 'ini-linea',
                                    children: [
                                      (0, i.jsx)(l.I, { name: 'target', size: 20 }),
                                      (0, i.jsxs)('span', {
                                        children: [
                                          (0, i.jsx)('small', { children: 'Tu siguiente paso' }),
                                          (0, i.jsx)('b', { children: w.tarea.t }),
                                        ],
                                      }),
                                      (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                                    ],
                                  })
                                : null
                              : (0, i.jsxs)(n(), {
                                  href: '/mi-compra',
                                  className: 'ini-linea',
                                  children: [
                                    (0, i.jsx)(l.I, { name: 'target', size: 20 }),
                                    (0, i.jsxs)('span', {
                                      children: [
                                        (0, i.jsx)('small', { children: 'Tu hoja de ruta' }),
                                        (0, i.jsx)('b', { children: 'Cr\xe9ala en 1 minuto' }),
                                      ],
                                    }),
                                    (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                                  ],
                                }),
                            L &&
                              (0, i.jsxs)(n(), {
                                href: `/academia/${L.id}`,
                                className: 'ini-linea',
                                children: [
                                  (0, i.jsx)(l.I, { name: 'spark', size: 20 }),
                                  (0, i.jsxs)('span', {
                                    children: [
                                      (0, i.jsxs)('small', {
                                        children: ['Academia \xb7 ', L.min, ' min'],
                                      }),
                                      (0, i.jsx)('b', { children: L.t }),
                                    ],
                                  }),
                                  (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                                ],
                              }),
                            (0, i.jsxs)(n(), {
                              href: '/zonas',
                              className: 'ini-linea',
                              children: [
                                (0, i.jsx)(l.I, { name: 'scale', size: 20 }),
                                (0, i.jsxs)('span', {
                                  children: [
                                    (0, i.jsx)('small', { children: 'Precios por zona' }),
                                    (0, i.jsx)('b', {
                                      children: '\xbfCu\xe1nto vale el m\xb2 en tu ciudad?',
                                    }),
                                  ],
                                }),
                                (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                              ],
                            }),
                          ],
                        }),
                        (0, i.jsx)(u.U, { aviso: !0 }),
                      ],
                    }),
                  }),
                ],
              })
            : (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(t.D, {}),
                  (0, i.jsx)('section', {
                    className: 'section ini',
                    children: (0, i.jsx)('div', {
                      className: 'container narrow',
                      children: (0, i.jsxs)('div', {
                        className: 'mc-lock card card-shadow',
                        children: [
                          (0, i.jsx)(l.I, { name: 'home', size: 26 }),
                          (0, i.jsx)('h1', { children: 'Tu app para comprar casa' }),
                          (0, i.jsx)('p', {
                            children:
                              'Tu copiloto desde el anuncio hasta la firma, para pagar menos y sin sustos.',
                          }),
                          (0, i.jsx)('ul', {
                            className: 'ini-valor',
                            children: C.map(([a, e]) =>
                              (0, i.jsxs)(
                                'li',
                                { children: [(0, i.jsx)(l.I, { name: a, size: 18 }), ' ', e] },
                                e,
                              ),
                            ),
                          }),
                          (0, i.jsxs)(n(), {
                            href: '/academia',
                            className: 'btn btn-lg btn-primary',
                            children: [
                              N.NB.replace('Desbloquear', 'Empezar'),
                              ' ',
                              (0, i.jsx)(l.I, { name: 'arrow', size: 18 }),
                            ],
                          }),
                          (0, i.jsx)(v.t, {}),
                          (0, i.jsxs)('p', {
                            className: 'small',
                            children: [
                              '\xbfYa tienes plan? ',
                              (0, i.jsx)(n(), { href: '/perfil', children: 'Entra en tu cuenta' }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              })
          : (0, i.jsxs)(i.Fragment, {
              children: [
                (0, i.jsx)(t.D, {}),
                (0, i.jsx)('section', {
                  className: 'section',
                  children: (0, i.jsx)('div', {
                    className: 'container narrow',
                    children: (0, i.jsx)('p', { className: 'muted', children: 'Cargando…' }),
                  }),
                }),
              ],
            });
      }
    },
    4609: (a, e, s) => {
      'use strict';
      s.d(e, { BO: () => r, g9: () => n, xS: () => i });
      let i = [
        'Electricidad',
        'Agua y humedades',
        'Estructura',
        'Ventanas, luz y ruido',
        'Edificio',
        'Papeles',
        'Barrio',
      ];
      function r(a, e = new Date().getFullYear()) {
        let s = a.anio ? e - a.anio : null,
          i = null !== s && s >= 40,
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
            i && {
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
            0 === a.planta && {
              id: 'capilaridad',
              area: 'Agua y humedades',
              t: 'Mira la parte baja de las paredes',
              por: 'En los bajos, la humedad puede subir desde el suelo (capilaridad): deja manchas blancas de salitre y pintura levantada en la parte baja de los muros.',
              siMal: 'Corregirla requiere obra. Pide presupuesto y neg\xf3cialo antes de ofertar.',
              ilus: 'capilaridad',
            },
            i && {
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
            !1 === a.ascensor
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
            i && {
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
        if (!a.obraNueva) return n;
        let l = new Set(['ventanas', 'luz', 'ruido', 'energia', 'noche', 'servicios']);
        return [...o, ...n.filter((a) => l.has(a.id))];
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
      function n(a, e) {
        return a.filter((a) => 'ojo' === e[a.id]);
      }
    },
    4866: (a, e, s) => {
      Promise.resolve().then(s.bind(s, 3812));
    },
    5193: (a, e, s) => {
      'use strict';
      s.d(e, { T: () => i });
      let i = {
        rojo: { t: 'Cuidado', badge: 'badge-red' },
        ambar: { t: 'Negocia', badge: 'badge-amber' },
        verde: { t: 'Buena base', badge: 'badge-green' },
      };
    },
    8403: (a, e, s) => {
      'use strict';
      s.d(e, { OU: () => i, n0: () => o, z8: () => r });
      let i = '\xbfC\xf3mo te sentir\xedas si ma\xf1ana no pudieras usar Pisito?',
        r = [
          { id: 'muy', t: 'Muy decepcionado' },
          { id: 'algo', t: 'Algo decepcionado' },
          { id: 'nada', t: 'Nada, no la echar\xeda de menos' },
        ],
        o = [
          { id: 'comprado', t: 'Ya he comprado (o reservado) casa' },
          { id: 'pausa', t: 'He dejado de buscar por ahora' },
          { id: 'util', t: 'No me ha resultado \xfatil' },
          { id: 'caro', t: 'Es caro para lo que aporta' },
          { id: 'falta', t: 'Le falta algo que necesito' },
          { id: 'otro', t: 'Otro motivo' },
        ];
    },
    8913: (a, e, s) => {
      'use strict';
      s.d(e, { FB: () => r, Fb: () => o });
      var i = s(5704);
      let r = {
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
      let o = (a) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(a);
    },
  },
  (a) => {
    (a.O(0, [8033, 9977, 7582, 9463, 2360, 1216, 8441, 4197, 7358], () => a((a.s = 4866))),
      (_N_E = a.O()));
  },
]);
