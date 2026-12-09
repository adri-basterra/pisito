(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [971],
  {
    1295: (e, a, s) => {
      'use strict';
      s.d(a, { m: () => r });
      var i = s(5155),
        o = s(9977);
      function r({ piso: e, className: a = '' }) {
        return e.foto
          ? (0, i.jsx)('img', {
              src: e.foto,
              alt: '',
              className: `foto-piso ${a}`,
              loading: 'lazy',
              referrerPolicy: 'no-referrer',
              decoding: 'async',
            })
          : (0, i.jsx)('span', {
              className: `foto-piso vacia ${a}`,
              'aria-hidden': 'true',
              children: (0, i.jsx)(o.I, { name: 'home', size: 22 }),
            });
      }
    },
    3631: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 4159));
    },
    4159: (e, a, s) => {
      'use strict';
      s.d(a, { Ficha: () => C });
      var i = s(5155),
        o = s(2115),
        r = s(2619),
        n = s.n(r),
        t = s(63),
        l = s(9977),
        c = s(5690),
        d = s(5193),
        m = s(6511),
        p = s(120),
        u = s(8913),
        h = s(2673),
        f = s(2477),
        x = s(9463),
        j = s(9350),
        b = s(8054);
      let g = () => new Date().toISOString().slice(0, 10),
        v = (e) => Number(e.replace(/[^\d]/g, '')) || 0;
      function N({ g: e, inf: a }) {
        let s = e.negociacion ?? { movs: [] },
          r = (0, b.rx)(a, e.piso, s),
          n = 'importe' in r ? r.importe : null,
          [t, c] = (0, o.useState)(''),
          [d, m] = (0, o.useState)(!1);
        function p(a, s) {
          ((0, x.qz)(e.id, { negociacion: a, ...(s ? { estado: s } : {}) }), c(''));
        }
        function h(a) {
          let i = v(t) || ('yo' === a ? (n ?? 0) : 0);
          i < 1e3 ||
            p(
              { ...s, movs: [...s.movs, { quien: a, importe: i, fecha: g() }] },
              'yo' === a && (e.estado ?? 'interesa') !== 'cerrado' ? 'ofertado' : void 0,
            );
        }
        async function f(e) {
          (await navigator.clipboard?.writeText(e).catch(() => {}),
            m(!0),
            setTimeout(() => m(!1), 2e3));
        }
        return (0, i.jsxs)('section', {
          className: 'fi-card ng',
          'aria-labelledby': 'ng-t',
          children: [
            (0, i.jsx)('h2', { id: 'ng-t', children: 'Tu negociaci\xf3n' }),
            'cerrado' === r.tipo
              ? (0, i.jsxs)('div', {
                  className: 'ng-ahorro',
                  children: [
                    (0, i.jsx)('span', { children: 'Has negociado' }),
                    (0, i.jsxs)('b', { children: [(0, u.Fb)(r.ahorro), ' menos'] }),
                    (0, i.jsxs)('small', {
                      children: [
                        'de lo que ped\xedan (',
                        (0, u.Fb)(a.precio),
                        ' → ',
                        (0, u.Fb)(s.final.precio),
                        ')',
                      ],
                    }),
                  ],
                })
              : (0, i.jsxs)('p', {
                  className: 'ng-meta',
                  children: [
                    'Ped\xedan ',
                    (0, u.Fb)(a.precio),
                    ' \xb7 tu objetivo ',
                    (0, u.Fb)(a.oferta.objetivoMin),
                    '–',
                    (0, u.Fb)(a.oferta.objetivoMax),
                    ' \xb7 tu techo ',
                    (0, u.Fb)(a.oferta.techo),
                  ],
                }),
            s.movs.length > 0 &&
              (0, i.jsx)('ol', {
                className: 'ng-movs',
                children: s.movs.map((e, a) =>
                  (0, i.jsxs)(
                    'li',
                    {
                      className: e.quien,
                      children: [
                        (0, i.jsx)('span', {
                          children: 'yo' === e.quien ? 'Tu oferta' : 'Su respuesta',
                        }),
                        (0, i.jsx)('b', { children: (0, u.Fb)(e.importe) }),
                      ],
                    },
                    a,
                  ),
                ),
              }),
            'cerrado' !== r.tipo &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsxs)('div', {
                    className: `ng-paso t-${r.tipo}`,
                    children: [
                      (0, i.jsx)('p', { className: 'mc-sig-k', children: 'Siguiente paso' }),
                      (0, i.jsx)('p', { children: r.texto }),
                      'mensaje' in r &&
                        (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsx)('pre', { className: 'ng-msg', children: r.mensaje }),
                            (0, i.jsxs)('button', {
                              type: 'button',
                              className: 'btn btn-sm btn-light',
                              onClick: () => f(r.mensaje),
                              children: [
                                (0, i.jsx)(l.I, { name: d ? 'check' : 'copy', size: 16 }),
                                ' ',
                                d ? 'Copiado' : 'Copiar mensaje',
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, i.jsxs)('div', {
                    className: 'ng-form',
                    children: [
                      (0, i.jsx)('input', {
                        className: 'input',
                        inputMode: 'numeric',
                        'aria-label': 'Importe en euros',
                        placeholder: n ? `${n.toLocaleString('es-ES')} €` : 'Importe en €',
                        value: t,
                        onChange: (e) => c(e.target.value.replace(/[^\d.]/g, '')),
                      }),
                      (0, i.jsxs)('div', {
                        className: 'ng-btns',
                        children: [
                          (0, i.jsx)('button', {
                            type: 'button',
                            className: 'btn btn-sm btn-primary',
                            onClick: () => h('yo'),
                            children: 'He ofrecido',
                          }),
                          (0, i.jsx)('button', {
                            type: 'button',
                            className: 'btn btn-sm btn-secondary',
                            onClick: () => h('ellos'),
                            disabled: !s.movs.length && !t,
                            children: 'Me responden',
                          }),
                          s.movs.length > 0 &&
                            (0, i.jsx)('button', {
                              type: 'button',
                              className: 'btn btn-sm btn-ghost',
                              onClick: function () {
                                let e = v(t) || s.movs[s.movs.length - 1]?.importe || 0;
                                e < 1e3 || p({ ...s, final: { precio: e, fecha: g() } }, 'cerrado');
                              },
                              children: '\xa1Aceptado!',
                            }),
                        ],
                      }),
                      (0, i.jsx)('small', {
                        className: 'muted',
                        children:
                          'Sin importe, \xabHe ofrecido\xbb apunta la cifra sugerida. \xab\xa1Aceptado!\xbb cierra con el \xfaltimo importe.',
                      }),
                    ],
                  }),
                ],
              }),
            s.movs.length > 0 &&
              (0, i.jsx)('button', {
                type: 'button',
                className: 'ng-deshacer',
                onClick: () =>
                  p(
                    s.final ? { ...s, final: null } : { ...s, movs: s.movs.slice(0, -1) },
                    s.final ? 'ofertado' : void 0,
                  ),
                children: 'Deshacer el \xfaltimo paso',
              }),
          ],
        });
      }
      var y = s(4483);
      let $ = [
        {
          fase: 'Una semana antes',
          items: [
            'Nota simple actualizada: sin cargas nuevas.',
            'Certificado de deuda cero de la comunidad y \xfaltimo recibo del IBI pagado.',
            'Si hay hipoteca: la FEIN firmada y tu visita gratis al notario para el acta de transparencia (Ley 5/2019).',
            'Pregunta a la gestor\xeda c\xf3mo pagar el resto (transferencia o cheque bancario) y a nombre de qui\xe9n.',
          ],
        },
        {
          fase: 'El d\xeda de la firma',
          items: [
            'DNI o NIE en vigor de todos los compradores.',
            'Comprueba que el vendedor cancela su hipoteca en la misma firma, si la tiene.',
            'Revisa que el precio y los metros de la escritura coinciden con lo pactado.',
            'Llaves, mandos y lectura de contadores de luz, agua y gas.',
          ],
        },
        {
          fase: 'Despu\xe9s',
          items: [
            'La gestor\xeda liquida el ITP y lo inscribe en el Registro: guarda los justificantes.',
            'Cambia luz, agua y gas a tu nombre y domicilia el IBI.',
            'Empadr\xf3nate: algunas rebajas de impuestos lo exigen.',
          ],
        },
      ];
      function M({ inf: e, cerrado: a }) {
        let s = (function (e, a = 0.1) {
            let s = 100 * Math.round((e.precio * a) / 100),
              i = Math.max(0, e.precio - e.hipoteca),
              o = [
                {
                  id: 'senal',
                  t: 'Se\xf1al (arras)',
                  cuando: 'Al firmar las arras',
                  euros: Math.min(s, i || s),
                  d: `Si pact\xe1is el ${Math.round(100 * a)} %. Se descuenta del precio.`,
                },
                {
                  id: 'resto',
                  t: e.hipoteca > 0 ? 'Resto de tu entrada' : 'Resto del precio',
                  cuando: 'En la notar\xeda',
                  euros: Math.max(0, i - s),
                  d:
                    e.hipoteca > 0
                      ? `El banco pone ${Math.round(100 * e.financiacion)} %.`
                      : 'Pagas al contado.',
                },
                {
                  id: 'gastos',
                  t: 'Notar\xeda, registro, gestor\xeda y tasaci\xf3n',
                  cuando: 'En la firma o en las semanas siguientes',
                  euros: 10 * Math.round(e.gastos / 10),
                  d: 'Estimaci\xf3n: pide la provisi\xf3n de fondos a la gestor\xeda.',
                },
                ...(e.fiscal
                  ? [
                      {
                        id: 'iva',
                        t: `${e.fiscal.nombreIva} (${Math.round(100 * e.fiscal.tipoIva)} %)`,
                        cuando: 'Al promotor, con cada pago',
                        euros: Math.round(e.fiscal.iva),
                        d: 'Va sumado a la reserva, a los pagos a cuenta y al resto en la escritura.',
                      },
                      {
                        id: 'ajd',
                        t: `AJD (${(100 * e.fiscal.tipoAjd).toLocaleString('es-ES')} %)`,
                        cuando: 'Normalmente en el mes siguiente',
                        euros: Math.round(e.fiscal.ajd),
                        d: e.fiscal.confirmado
                          ? 'Seg\xfan tu comunidad.'
                          : 'Estimaci\xf3n prudente: conf\xedrmalo con la notar\xeda.',
                      },
                    ]
                  : [
                      {
                        id: 'itp',
                        t: `Impuesto (ITP ${(100 * e.tipoItp).toLocaleString('es-ES', { maximumFractionDigits: 1 })} %)`,
                        cuando: 'Normalmente en el mes siguiente',
                        euros: Math.round(e.itp),
                        d: 'Seg\xfan tu comunidad y tu perfil.',
                      },
                    ]),
              ];
            return (
              e.fiscal &&
                (o[0] = {
                  ...o[0],
                  t: 'Reserva y pagos a cuenta',
                  cuando: 'Al reservar y durante la obra',
                  d: 'Exige el certificado de aval de cada pago. Se descuenta del precio.',
                }),
              e.agencia > 0 &&
                o.push({
                  id: 'agencia',
                  t: 'Honorarios de agencia',
                  cuando: 'Seg\xfan su contrato',
                  euros: Math.round(e.agencia),
                }),
              e.totalArreglos > 0 &&
                o.push({
                  id: 'obras',
                  t: 'Obras',
                  cuando: 'Despu\xe9s de entrar',
                  euros: e.totalArreglos,
                  d: 'No entran en la hipoteca.',
                }),
              o
            );
          })(e),
          o = s.reduce((e, a) => e + a.euros, 0);
        return (0, i.jsxs)('section', {
          className: 'fi-card df',
          'aria-labelledby': 'df-t',
          children: [
            (0, i.jsx)('h2', { id: 'df-t', children: 'Hasta la firma' }),
            (0, i.jsx)('p', {
              className: 'muted small',
              children: a
                ? `Con tu precio cerrado de ${(0, u.Fb)(e.precio)}.`
                : `Con el precio que piden (${(0, u.Fb)(e.precio)}): se recalcula al cerrar.`,
            }),
            (0, i.jsxs)('div', {
              className: 'df-acc',
              children: [
                (0, i.jsxs)(n(), {
                  href: '/academia/arras',
                  className: 'pf-row',
                  children: [
                    (0, i.jsxs)('span', {
                      children: [
                        (0, i.jsx)(l.I, { name: 'file', size: 18 }),
                        ' Revisa las arras antes de pagar la se\xf1al',
                      ],
                    }),
                    (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                  ],
                }),
                e.hipoteca > 0 &&
                  (0, i.jsxs)(n(), {
                    href: '/academia/hipoteca',
                    className: 'pf-row',
                    children: [
                      (0, i.jsxs)('span', {
                        children: [
                          (0, i.jsx)(l.I, { name: 'list', size: 18 }),
                          ' Compara las ofertas de hipoteca',
                        ],
                      }),
                      (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                    ],
                  }),
              ],
            }),
            (0, i.jsx)('h3', { children: 'Lo que sale de tu cuenta' }),
            (0, i.jsxs)('ul', {
              className: 'df-pagos',
              children: [
                s.map((e) =>
                  (0, i.jsxs)(
                    'li',
                    {
                      children: [
                        (0, i.jsxs)('div', {
                          children: [
                            (0, i.jsx)('b', { children: e.t }),
                            (0, i.jsxs)('small', {
                              children: [e.cuando, e.d ? ` \xb7 ${e.d}` : ''],
                            }),
                          ],
                        }),
                        (0, i.jsx)('span', { children: (0, u.Fb)(e.euros) }),
                      ],
                    },
                    e.id,
                  ),
                ),
                (0, i.jsxs)('li', {
                  className: 'df-total',
                  children: [
                    (0, i.jsx)('div', {
                      children: (0, i.jsx)('b', { children: 'Total de tu bolsillo' }),
                    }),
                    (0, i.jsx)('span', { children: (0, u.Fb)(o) }),
                  ],
                }),
              ],
            }),
            $.map((e) =>
              (0, i.jsxs)(
                'details',
                {
                  className: 'df-fase',
                  children: [
                    (0, i.jsx)('summary', { children: e.fase }),
                    (0, i.jsx)('ul', {
                      children: e.items.map((e) => (0, i.jsx)('li', { children: e }, e)),
                    }),
                  ],
                },
                e.fase,
              ),
            ),
          ],
        });
      }
      var S = s(6739),
        z = s(1295),
        w = s(4088),
        E = s(4609);
      let q = {
        interesa: {
          t: 'Llama y pide visita',
          d: 'En 5 minutos sabes si merece la pena. Pregunta:',
          puntos: [
            '\xbfCu\xe1nto tiempo lleva a la venta? \xbfHa bajado de precio?',
            '\xbfPor qu\xe9 venden?',
            '\xbfHa tenido ofertas? \xbfDe cu\xe1nto?',
            '\xbfHay derramas aprobadas o pendientes?',
            '\xbfSe entrega libre de inquilinos?',
          ],
        },
        visitar: {
          t: 'Prepara la visita',
          d: 'Repasa el checklist de abajo: toca \xab\xbfPor qu\xe9?\xbb en cada punto para saber qu\xe9 buscar. En la visita, marca \xabBien\xbb u \xabOjo\xbb.',
        },
        visitado: {
          t: '\xbfTe convence? Haz tu oferta',
          d: 'Antes, sube la nota simple: si faltan metros o hay cargas, tu oferta baja. Usa tambi\xe9n los \xabOjo\xbb de la visita. Siempre por escrito y con fecha l\xedmite.',
        },
        ofertado: {
          t: 'Si te contraofertan',
          d: 'Sube poco a poco hacia tu objetivo, con un motivo cada vez, y no pases de tu techo. Si aceptan, pide la nota simple y prepara las arras con sus cl\xe1usulas.',
        },
        cerrado: {
          t: 'Precio cerrado: ahora, a firmar bien',
          d: 'Revisa el contrato de arras antes de pagar la se\xf1al, compara las ofertas de hipoteca y prepara el d\xeda de la firma. Lo tienes aqu\xed abajo.',
        },
        descartado: {
          t: 'Descartado',
          d: 'Bien hecho: descartar r\xe1pido es parte de comprar bien. Si cambia algo (por ejemplo, baja de precio), vuelve a moverlo.',
        },
      };
      function C() {
        let e = (0, t.useRouter)(),
          [a, s] = (0, o.useState)(void 0),
          [r, b] = (0, o.useState)(''),
          [g, v] = (0, o.useState)(''),
          [$, C] = (0, o.useState)(''),
          I = (0, o.useRef)(void 0);
        if (
          ((0, o.useEffect)(() => {
            let e = new URLSearchParams(window.location.search).get('id'),
              a = () => {
                let a = (0, x.p0)().find((a) => a.id === e) ?? null;
                return (s(a), a);
              },
              i = a();
            return (
              b(i?.notas ?? ''),
              v(i?.nombre ?? ''),
              window.addEventListener(x.vl, a),
              () => window.removeEventListener(x.vl, a)
            );
          }, []),
          void 0 === a)
        )
          return (0, i.jsxs)(i.Fragment, {
            children: [
              (0, i.jsx)(c.D, {}),
              (0, i.jsx)('section', {
                className: 'section',
                children: (0, i.jsx)('div', {
                  className: 'container narrow',
                  children: (0, i.jsx)('p', { className: 'muted', children: 'Cargando…' }),
                }),
              }),
            ],
          });
        if (null === a)
          return (0, i.jsxs)(i.Fragment, {
            children: [
              (0, i.jsx)(c.D, {}),
              (0, i.jsx)('section', {
                className: 'section',
                children: (0, i.jsxs)('div', {
                  className: 'container narrow',
                  children: [
                    (0, i.jsx)('p', {
                      children: 'No encontramos este piso. Puede que lo borraras.',
                    }),
                    (0, i.jsx)(n(), {
                      href: '/mis-pisos',
                      className: 'btn btn-primary',
                      children: 'Volver a Mis pisos',
                    }),
                  ],
                }),
              }),
            ],
          });
        let F = (0, x.p0)(),
          P = (0, x.qs)(a, F),
          A = (0, x.zF)(a.piso, F, a.clave).length,
          T = a.estado ?? 'interesa',
          k = (0, E.BO)(a.piso),
          L = d.T[P?.veredicto ?? a.veredicto],
          D = q[T] ?? {
            t: x.SE.find((status) => status.id === T)?.t ?? 'Estado personalizado',
            d: 'Puedes cambiar el estado de este piso cuando quieras.',
          };
        async function H(e) {
          if (!e) return;
          C('');
          let s = await (0, w.t)(e, 360, 270).catch(() => null);
          s ? (0, x.v8)(a.id, { foto: s }) : C('No hemos podido leer esa imagen.');
        }
        return (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsx)(c.D, {}),
            (0, i.jsx)('section', {
              className: 'section fi',
              children: (0, i.jsxs)('div', {
                className: 'container narrow',
                children: [
                  (0, i.jsxs)(n(), {
                    href: '/mis-pisos',
                    className: 'mc-volver',
                    children: [(0, i.jsx)(l.I, { name: 'arrow', size: 16 }), ' Mis pisos'],
                  }),
                  a.piso.foto && (0, i.jsx)(z.m, { piso: a.piso, className: 'fi-foto' }),
                  (0, i.jsxs)('div', {
                    className: 'fi-ident',
                    children: [
                      (0, i.jsxs)('div', {
                        className: `fi-fila${a.piso.foto ? '' : ' fi-sinfoto'}`,
                        children: [
                          !a.piso.foto && (0, i.jsx)(z.m, { piso: a.piso }),
                          (0, i.jsxs)('label', {
                            className: 'btn btn-sm btn-light',
                            children: [
                              a.piso.foto ? 'Cambiar foto' : 'A\xf1adir foto',
                              (0, i.jsx)('input', {
                                type: 'file',
                                accept: 'image/*',
                                hidden: !0,
                                onChange: (e) => H(e.target.files?.[0]),
                              }),
                            ],
                          }),
                          a.url &&
                            (0, i.jsxs)('a', {
                              className: 'btn btn-sm btn-ghost',
                              href: a.url,
                              target: '_blank',
                              rel: 'noopener noreferrer nofollow',
                              children: [
                                'Abrir el anuncio ',
                                (0, i.jsx)(l.I, { name: 'arrow', size: 14 }),
                              ],
                            }),
                        ],
                      }),
                      $ &&
                        (0, i.jsx)('p', { className: 'msg-err small', role: 'alert', children: $ }),
                      (0, i.jsx)('input', {
                        className: 'input',
                        'aria-label': 'Nombre del piso',
                        placeholder: 'Ponle un nombre (ej.: El de la terraza)',
                        maxLength: 60,
                        value: g,
                        onChange: (e) => v(e.target.value),
                        onBlur: () => (0, x.qz)(a.id, { nombre: g.trim() || void 0 }),
                      }),
                    ],
                  }),
                  (0, i.jsxs)('div', {
                    className: 'piso-top',
                    children: [
                      (0, i.jsxs)('div', {
                        style: { minWidth: 0 },
                        children: [
                          (0, i.jsx)('h1', {
                            className: 'fi-h',
                            children: a.nombre || a.piso.zona || a.piso.municipio || a.titulo,
                          }),
                          (0, i.jsx)('p', {
                            className: 'small muted',
                            children: [
                              a.piso.habitaciones ? `${a.piso.habitaciones} hab.` : null,
                              a.piso.m2 ? `${a.piso.m2} m\xb2` : null,
                              a.nombre || a.piso.zona ? a.piso.municipio : null,
                              a.piso.garaje === true
                                ? 'Garaje'
                                : a.piso.garaje === false
                                  ? 'Sin garaje'
                                  : 'Garaje sin confirmar',
                            ]
                              .filter(Boolean)
                              .join(' \xb7 '),
                          }),
                          (0, i.jsxs)('p', {
                            className: 'xsmall muted',
                            children: [
                              'Guardado el ',
                              (0, x.By)(a.fecha),
                              a.piso.anio ? ` \xb7 A\xf1o ${a.piso.anio}` : '',
                              null !== a.piso.planta
                                ? ` \xb7 Planta ${0 === a.piso.planta ? 'baja' : a.piso.planta}`
                                : '',
                            ],
                          }),
                        ],
                      }),
                      (0, i.jsx)('span', { className: `badge ${L.badge}`, children: L.t }),
                    ],
                  }),
                  (0, i.jsxs)('label', {
                    className: 'small',
                    children: [
                      'Garaje ',
                      (0, i.jsxs)('select', {
                        className: 'input',
                        'aria-label': 'Garaje del piso',
                        value: a.piso.garaje === true ? 'si' : a.piso.garaje === false ? 'no' : '',
                        onChange: (event) =>
                          (0, x.v8)(a.id, {
                            garaje: event.target.value === '' ? null : event.target.value === 'si',
                          }),
                        children: [
                          (0, i.jsx)('option', { value: '', children: 'Sin confirmar' }),
                          (0, i.jsx)('option', { value: 'si', children: 'Sí' }),
                          (0, i.jsx)('option', { value: 'no', children: 'No' }),
                        ],
                      }),
                    ],
                  }),
                  (0, i.jsx)('div', {
                    className: 'fi-estados',
                    role: 'radiogroup',
                    'aria-label': 'Estado del piso',
                    children: x.SE.map((e) =>
                      (0, i.jsx)(
                        'button',
                        {
                          role: 'radio',
                          'aria-checked': T === e.id,
                          className: `e-${e.id}`,
                          onClick: () => (0, x.qz)(a.id, { estado: e.id }),
                          children: e.t,
                        },
                        e.id,
                      ),
                    ),
                  }),
                  (0, i.jsxs)('article', {
                    className: 'fi-hacer',
                    children: [
                      (0, i.jsx)('p', { className: 'mc-sig-k', children: 'Qu\xe9 toca ahora' }),
                      (0, i.jsx)('h2', { children: D.t }),
                      (0, i.jsx)('p', { children: D.d }),
                      D.puntos &&
                        (0, i.jsx)('ol', {
                          children: D.puntos.map((e) => (0, i.jsx)('li', { children: e }, e)),
                        }),
                      ('visitar' === T || 'visitado' === T) &&
                        !a.piso.nota &&
                        (0, i.jsxs)(n(), {
                          href: `${(0, x.dj)(a)}#nota-simple`,
                          className: 'btn btn-light',
                          children: [
                            'Subir la nota simple ',
                            (0, i.jsx)(l.I, { name: 'file', size: 16 }),
                          ],
                        }),
                      'visitado' === T &&
                        (0, i.jsxs)(n(), {
                          href: `${(0, x.dj)(a)}#mensaje`,
                          className: 'btn btn-light',
                          children: [
                            'Ver mi mensaje de oferta ',
                            (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                          ],
                        }),
                    ],
                  }),
                  P &&
                    (0, i.jsxs)('section', {
                      className: 'fi-card',
                      children: [
                        (0, i.jsx)('h2', { children: 'Los n\xfameros' }),
                        (0, i.jsx)(h.m, { p: (0, f.d)(P, a.piso), compacta: !0 }),
                        (0, i.jsxs)('div', {
                          className: 'mp-precios fi-num',
                          children: [
                            (0, i.jsxs)('div', {
                              children: [
                                (0, i.jsx)('b', { children: (0, u.Fb)(a.precio) }),
                                (0, i.jsx)('span', { children: 'Piden' }),
                              ],
                            }),
                            (0, i.jsxs)('div', {
                              children: [
                                (0, i.jsx)('b', { children: (0, u.Fb)(P.oferta.inicial) }),
                                (0, i.jsx)('span', { children: 'Tu 1.\xaa oferta' }),
                              ],
                            }),
                            (0, i.jsxs)('div', {
                              children: [
                                (0, i.jsx)('b', { children: (0, u.Fb)(P.oferta.techo) }),
                                (0, i.jsx)('span', { children: 'Tu techo' }),
                              ],
                            }),
                            (0, i.jsxs)('div', {
                              children: [
                                (0, i.jsx)('b', { children: (0, u.Fb)(P.costeReal) }),
                                (0, i.jsx)('span', { children: 'Coste real' }),
                              ],
                            }),
                          ],
                        }),
                        (0, i.jsx)(S.G, { inf: P }),
                        (0, i.jsx)(m.s, { inf: P }),
                        (0, i.jsxs)(n(), {
                          href: (0, x.dj)(a),
                          className: 'pf-row',
                          children: [
                            (0, i.jsxs)('span', {
                              children: [
                                (0, i.jsx)(l.I, { name: 'file', size: 18 }),
                                ' Ver el informe completo',
                              ],
                            }),
                            (0, i.jsx)(l.I, { name: 'arrow', size: 16 }),
                          ],
                        }),
                      ],
                    }),
                  P &&
                    (0, i.jsx)(j.J, {
                      piso: a.piso,
                      comprador: a.comprador,
                      inf: P,
                      nComparables: A,
                      onPiso: (e, s) => (0, x.v8)(a.id, { [e]: s }),
                      onComprador: (e, s) => (0, x.b6)(a.id, { [e]: s }),
                    }),
                  P && (0, i.jsx)(N, { g: a, inf: P }),
                  P &&
                    ('ofertado' === T || 'cerrado' === T) &&
                    (0, i.jsx)(M, {
                      inf: a.negociacion?.final
                        ? ((0, x.qs)(
                            { ...a, piso: { ...a.piso, precio: a.negociacion.final.precio } },
                            F,
                          ) ?? P)
                        : P,
                      cerrado: !!a.negociacion?.final,
                    }),
                  (0, i.jsx)(y.O, {
                    piso: a.piso,
                    onCatastro: (e) =>
                      (0, x.v8)(a.id, { catastro: e, ...(a.piso.anio ? {} : { anio: e.anio }) }),
                  }),
                  (0, i.jsxs)('section', {
                    className: 'fi-card',
                    children: [
                      (0, i.jsx)('h2', { children: 'Tus notas' }),
                      (0, i.jsx)('textarea', {
                        className: 'input fi-notas',
                        value: r,
                        onChange: (e) => {
                          var s;
                          (b((s = e.target.value)),
                            clearTimeout(I.current),
                            (I.current = setTimeout(
                              () => (0, x.qz)(a.id, { notas: s.slice(0, 2e3) }),
                              600,
                            )));
                        },
                        placeholder:
                          'Ej.: Mucha luz por la ma\xf1ana. El vecino de abajo dice que hubo una gotera en 2023. Agencia: Ana, 600…',
                        rows: 4,
                      }),
                      (0, i.jsx)('small', { className: 'muted', children: 'Se guarda solo.' }),
                    ],
                  }),
                  (0, i.jsxs)('section', {
                    className: 'fi-card',
                    children: [
                      (0, i.jsx)('h2', { children: 'Checklist de la visita' }),
                      (0, i.jsx)(p.x, {
                        items: k,
                        marcas: a.visita ?? {},
                        onMarca: function (e, s) {
                          let i = { ...(a.visita ?? {}) };
                          (s ? (i[e] = s) : delete i[e], (0, x.qz)(a.id, { visita: i }));
                        },
                      }),
                    ],
                  }),
                  (0, i.jsxs)('div', {
                    className: 'fi-acc',
                    children: [
                      (0, i.jsxs)(n(), {
                        href: '/mis-pisos',
                        className: 'btn btn-secondary',
                        children: [
                          (0, i.jsx)(l.I, { name: 'list', size: 16 }),
                          ' Comparar en Mis pisos',
                        ],
                      }),
                      (0, i.jsxs)('button', {
                        type: 'button',
                        className: 'btn btn-ghost',
                        onClick: async function () {
                          if (!window.confirm(`\xbfBorrar \xab${a.titulo}\xbb de Mis pisos?`))
                            return;
                          let t = localStorage.getItem('pl_pisos');
                          (0, x.e_)(a.id);
                          try {
                            await window.PISITO_FLUSH_DELETION?.(a.id);
                            window.location.assign(
                              window.PISITO_BASE
                                ? window.PISITO_BASE + 'mis-pisos/'
                                : '/mis-pisos.html',
                            );
                          } catch (s) {
                            (null === t
                              ? localStorage.removeItem('pl_pisos')
                              : localStorage.setItem('pl_pisos', t),
                              window.dispatchEvent(new Event('pl-pisos')),
                              window.alert(`No se pudo guardar el borrado: ${s.message}`));
                          }
                        },
                        children: [(0, i.jsx)(l.I, { name: 'trash', size: 16 }), ' Borrar'],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
    },
    5193: (e, a, s) => {
      'use strict';
      s.d(a, { T: () => i });
      let i = {
        rojo: { t: 'Cuidado', badge: 'badge-red' },
        ambar: { t: 'Negocia', badge: 'badge-amber' },
        verde: { t: 'Buena base', badge: 'badge-green' },
      };
    },
    6511: (e, a, s) => {
      'use strict';
      s.d(a, { s: () => r });
      var i = s(5155);
      let o = (e) => Math.round(e).toLocaleString('es-ES', { useGrouping: 'always' });
      function r({ inf: e, compacto: a }) {
        let s = e.referencia;
        if (!e.precioM2 || !s) return null;
        let r = Math.round(100 * s.pct),
          n = r > 3,
          t = r < -3,
          l = 1.08 * Math.max(e.precioM2, s.eurM2),
          c =
            'tasacion' === s.tipo
              ? a
                ? `Media ${s.municipio ?? 'municipio'}`
                : `Media de todo ${s.municipio ?? 'el municipio'}`
              : 'comparables' === s.tipo
                ? `Tus ${s.n} pisos de la zona`
                : 'Tu zona';
        return (0, i.jsxs)('div', {
          className: `pref${a ? ' compacto' : ''}`,
          children: [
            (0, i.jsxs)('div', {
              className: 'pref-fila',
              children: [
                (0, i.jsx)('span', { children: 'Este piso' }),
                (0, i.jsx)('span', {
                  className: 'pref-bar',
                  children: (0, i.jsx)('i', {
                    className: n ? 'caro' : '',
                    style: { width: `${(e.precioM2 / l) * 100}%` },
                  }),
                }),
                (0, i.jsxs)('b', { children: [o(e.precioM2), ' €/m\xb2'] }),
              ],
            }),
            (0, i.jsxs)('div', {
              className: 'pref-fila',
              children: [
                (0, i.jsx)('span', { children: c }),
                (0, i.jsx)('span', {
                  className: 'pref-bar',
                  children: (0, i.jsx)('i', {
                    className: 'ref',
                    style: { width: `${(s.eurM2 / l) * 100}%` },
                  }),
                }),
                (0, i.jsxs)('b', { children: [o(s.eurM2), ' €/m\xb2'] }),
              ],
            }),
            (0, i.jsxs)('p', {
              className: `pref-v ${n ? 'caro' : t ? 'barato' : ''}`,
              children: [
                n ? `${r} % por encima de` : t ? `${-r} % por debajo de` : 'En l\xednea con',
                ' ',
                'tasacion' === s.tipo
                  ? 'lo que tasan los bancos de media en todo el municipio'
                  : 'comparables' === s.tipo
                    ? 'tus pisos guardados en la misma zona'
                    : 'tu zona',
              ],
            }),
            'tasacion' === s.tipo &&
              !a &&
              (0, i.jsxs)('p', {
                className: 'xsmall muted',
                children: [
                  'Es la media de todo ',
                  s.municipio ?? 'el municipio',
                  ': un barrio bueno o malo se aleja mucho. Pon el barrio y compararemos con tus pisos de esa zona.',
                ],
              }),
          ],
        });
      }
    },
    8054: (e, a, s) => {
      'use strict';
      s.d(a, { Rl: () => t, rx: () => n });
      var i = s(3417);
      let o = (e) =>
          new Intl.NumberFormat('es-ES', {
            maximumFractionDigits: 0,
            useGrouping: 'always',
          }).format(Math.round(e)) + ' €',
        r = 1 / 3;
      function n(e, a, s, t = new Date()) {
        if (s?.final) {
          let a = Math.max(0, e.precio - s.final.precio);
          return {
            tipo: 'cerrado',
            ahorro: a,
            texto: `Cerrado en ${o(s.final.precio)}: ${o(a)} menos de lo que ped\xedan.`,
          };
        }
        let l = s?.movs ?? [];
        if (!l.length)
          return {
            tipo: 'primera',
            importe: e.oferta.inicial,
            texto: 'Empieza por tu primera oferta, por escrito y con plazo.',
            mensaje: (0, i.Vj)(e, a),
          };
        let c = l[l.length - 1],
          d = [...(s?.movs ?? [])].reverse().find((e) => 'yo' === e.quien) ?? null;
        if ('yo' === c.quien)
          return {
            tipo: 'esperar',
            texto:
              'Espera su respuesta 2 o 3 d\xedas. Si no contestan, pregunta si han trasladado tu oferta al propietario: no subas sin respuesta.',
          };
        let m = c.importe,
          p = d?.importe ?? e.oferta.inicial,
          { objetivoMin: u, techo: h } = e.oferta,
          f = (function (e) {
            let a = [];
            e.totalArreglos > 0 &&
              a.push(`hay que invertir unos ${o(e.totalArreglos)} en obras para vivir en \xe9l`);
            let s = e.alertas.find((e) => 'm2-registro' === e.id || 'm2-catastro' === e.id);
            for (let i of (s && a.push(s.titulo.charAt(0).toLowerCase() + s.titulo.slice(1)),
            e.referencia &&
              e.referencia.pct > 0.03 &&
              a.push(
                `el precio est\xe1 un ${Math.round(100 * e.referencia.pct)} % por encima de ${'comparables' === e.referencia.tipo ? 'otros pisos de la zona' : 'la referencia de la zona'}`,
              ),
            e.alertas))
              i.ajuste > 0 &&
                'sobreprecio' !== i.id &&
                a.push(i.titulo.replace(/:.*/, '').toLowerCase());
            return (
              0 === e.financiacion && a.push('pago al contado, sin esperar al banco'),
              a.push('puedo firmar arras en pocos d\xedas'),
              [...new Set(a)]
            );
          })(e),
          x = f[Math.min(l.filter((e) => 'yo' === e.quien).length - 1, f.length - 1)] ?? f[0],
          j = new Date(t.getTime() + 3 * 864e5).toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          });
        if (m <= u)
          return {
            tipo: 'aceptar',
            importe: m,
            texto: `${o(m)} est\xe1 dentro de tu objetivo: ac\xe9ptalo por escrito antes de que cambien de idea.`,
            mensaje: `Hola,

Acepto ${o(m)}. Para avanzar, \xbfme envi\xe1is la nota simple actualizada y el borrador de las arras?

Gracias.`,
          };
        if (p >= h || m <= p)
          return {
            tipo: 'plantarse',
            importe: p,
            texto:
              p > h
                ? `Tu oferta ya pasa de tu techo (${o(h)}). No subas m\xe1s: di que ${o(p)} es tu \xfaltima oferta.`
                : `Ya est\xe1s en tu techo (${o(h)}). No subas m\xe1s: di que es tu \xfaltima oferta. Muchas veces vuelven.`,
            mensaje: `Hola,

Entiendo vuestra posici\xf3n. ${o(p)} es mi \xfaltima oferta: ${x}. La mantengo hasta el ${j}.

Un saludo.`,
          };
        let b = Math.min(h, m, Math.max(p + 500, 500 * Math.round((p + (m - p) * r) / 500)));
        return b >= m && m <= h
          ? {
              tipo: 'aceptar',
              importe: m,
              texto: `Os separan menos de 500 € y ${o(m)} no pasa de tu techo: cierra.`,
              mensaje: `Hola,

Acepto ${o(m)}. \xbfMe envi\xe1is la nota simple y el borrador de las arras?

Gracias.`,
            }
          : {
              tipo: 'subir',
              importe: b,
              texto: `Sube a ${o(b)}: un tercio de lo que os separa, con un motivo. Tu techo es ${o(h)}.`,
              mensaje: `Hola,

Gracias por la respuesta. Puedo subir a ${o(b)}: ${x}. Es mi oferta por escrito, v\xe1lida hasta el ${j}.

Un saludo.`,
            };
      }
      function t(e) {
        let a = e.reduce((e, a) => e + (a.final ? Math.max(0, a.precio - a.final) : 0), 0),
          s = e.filter((e) => e.final).length,
          i = e.filter((e) => e.activo && !e.final && e.objetivoMin);
        return {
          real: a,
          cerrados: s,
          potencial: i.reduce((e, a) => e + Math.max(0, a.precio - a.objetivoMin), 0),
          activos: i.length,
        };
      }
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 9339, 8441, 4197, 7358], () => e((e.s = 3631))),
      (_N_E = e.O()));
  },
]);
