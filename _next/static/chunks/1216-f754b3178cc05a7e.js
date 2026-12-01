'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1216],
  {
    2357: (a, e, s) => {
      s.d(e, { U: () => t });
      var r = s(5155),
        i = s(2115),
        o = s(9977);
      let n = 'pl_instalar_cerrado';
      function t({ aviso: a = !1 }) {
        let [e, s] = (0, i.useState)(null),
          [t, l] = (0, i.useState)(null),
          [d, c] = (0, i.useState)(!1),
          [u, p] = (0, i.useState)(!a);
        if (
          ((0, i.useEffect)(() => {
            s(
              (function () {
                let a = navigator.userAgent,
                  e =
                    /iPhone|iPad|iPod/i.test(a) ||
                    ('MacIntel' === navigator.platform && navigator.maxTouchPoints > 1),
                  s = /Android/i.test(a);
                return {
                  sistema: e ? 'ios' : s ? 'android' : 'otro',
                  instalada:
                    window.matchMedia('(display-mode: standalone)').matches ||
                    !0 === navigator.standalone,
                };
              })(),
            );
            try {
              c('1' === localStorage.getItem(n));
            } catch {}
            let a = (a) => {
                (a.preventDefault(), l(a));
              },
              e = () => s((a) => (a ? { ...a, instalada: !0 } : a));
            return (
              window.addEventListener('beforeinstallprompt', a),
              window.addEventListener('appinstalled', e),
              () => {
                (window.removeEventListener('beforeinstallprompt', a),
                  window.removeEventListener('appinstalled', e));
              }
            );
          }, []),
          !e || e.instalada || (a && d))
        )
          return null;
        async function m() {
          t && (await t.prompt(), await t.userChoice.catch(() => null), l(null));
        }
        let h = [
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Abre ',
                (0, r.jsx)('b', { children: 'adri-basterra.github.io/pisito' }),
                ' en ',
                (0, r.jsx)('b', { children: 'Safari' }),
                '.',
              ],
            }),
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Pulsa el bot\xf3n ',
                (0, r.jsx)('b', { children: 'Compartir' }),
                ' ',
                (0, r.jsx)('span', {
                  className: 'ia-ic',
                  children: (0, r.jsx)(o.I, { name: 'share', size: 14 }),
                }),
                ' (abajo, en el centro).',
              ],
            }),
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Baja y elige ',
                (0, r.jsx)('b', { children: '\xabA\xf1adir a pantalla de inicio\xbb' }),
                ' → ',
                (0, r.jsx)('b', { children: 'A\xf1adir' }),
                '.',
              ],
            }),
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Abre la app desde su icono y ',
                (0, r.jsx)('b', { children: 'entra una vez' }),
                ' con tu email.',
              ],
            }),
          ],
          b = [
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Abre ',
                (0, r.jsx)('b', { children: 'adri-basterra.github.io/pisito' }),
                ' en ',
                (0, r.jsx)('b', { children: 'Chrome' }),
                '.',
              ],
            }),
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Pulsa el men\xfa ',
                (0, r.jsx)('b', { children: '⋮' }),
                ' (arriba a la derecha).',
              ],
            }),
            (0, r.jsxs)(r.Fragment, {
              children: [
                'Elige ',
                (0, r.jsx)('b', { children: '\xabInstalar aplicaci\xf3n\xbb' }),
                ' o \xabA\xf1adir a pantalla de inicio\xbb.',
              ],
            }),
          ];
        return (0, r.jsxs)('section', {
          className: `ia${a ? ' aviso' : ''}`,
          'aria-labelledby': 'ia-t',
          children: [
            (0, r.jsxs)('div', {
              className: 'ia-cab',
              children: [
                (0, r.jsx)('span', {
                  className: 'ia-logo',
                  children: (0, r.jsx)(o.I, { name: 'phone', size: 20 }),
                }),
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsx)('h2', { id: 'ia-t', children: 'Tenla en tu m\xf3vil como una app' }),
                    (0, r.jsx)('p', {
                      children:
                        'Con su icono en la pantalla de inicio y a pantalla completa. Gratis, sin tiendas.',
                    }),
                  ],
                }),
                a &&
                  (0, r.jsx)('button', {
                    type: 'button',
                    className: 'ia-x',
                    'aria-label': 'Cerrar',
                    onClick: function () {
                      c(!0);
                      try {
                        localStorage.setItem(n, '1');
                      } catch {}
                    },
                    children: (0, r.jsx)(o.I, { name: 'x', size: 18 }),
                  }),
              ],
            }),
            t
              ? (0, r.jsxs)('button', {
                  type: 'button',
                  className: 'btn btn-primary ia-btn',
                  onClick: m,
                  children: [(0, r.jsx)(o.I, { name: 'download', size: 18 }), ' Instalar la app'],
                })
              : a && !u
                ? (0, r.jsx)('button', {
                    type: 'button',
                    className: 'btn btn-secondary ia-btn',
                    onClick: () => p(!0),
                    children: 'Ver c\xf3mo se hace',
                  })
                : (0, r.jsxs)(r.Fragment, {
                    children: [
                      ('ios' === e.sistema || 'otro' === e.sistema) &&
                        (0, r.jsxs)('div', {
                          className: 'ia-sis',
                          children: [
                            'otro' === e.sistema && (0, r.jsx)('b', { children: 'iPhone' }),
                            (0, r.jsx)('ol', {
                              children: h.map((a, e) => (0, r.jsx)('li', { children: a }, e)),
                            }),
                          ],
                        }),
                      ('android' === e.sistema || 'otro' === e.sistema) &&
                        (0, r.jsxs)('div', {
                          className: 'ia-sis',
                          children: [
                            'otro' === e.sistema && (0, r.jsx)('b', { children: 'Android' }),
                            (0, r.jsx)('ol', {
                              children: b.map((a, e) => (0, r.jsx)('li', { children: a }, e)),
                            }),
                            (0, r.jsxs)('p', {
                              className: 'ia-extra',
                              children: [
                                (0, r.jsx)(o.I, { name: 'zap', size: 14 }),
                                ' En Android, despu\xe9s podr\xe1s mandar anuncios desde Idealista con ',
                                (0, r.jsx)('b', { children: 'Compartir → Pisito' }),
                                '.',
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
    7972: (a, e, s) => {
      s.d(e, { N1: () => t, Pv: () => i, R8: () => d, SG: () => l, iu: () => n });
      var r = s(9646);
      let i = [
          { id: 'empezar', t: 'Estoy empezando', fase: 'prepara' },
          { id: 'buscar', t: 'Ya busco pisos', fase: 'busca' },
          { id: 'piso', t: 'Tengo un piso en mente', fase: 'analiza' },
          { id: 'negociar', t: 'Voy a hacer una oferta', fase: 'negocia' },
          { id: 'arras', t: 'Voy a firmar arras', fase: 'firma' },
        ],
        o = (a) => `${(Math.round(1e3 * a) / 10).toLocaleString('es-ES')} %`;
      function n(a) {
        let e = a.ccaa ? (0, r.Jn)(a.ccaa) : void 0,
          s =
            e && a.menor35 && (0, r.Th)(e.id, { menor35: !0 })
              ? e.reducciones.find((a) => 'joven' === a.caso)
              : void 0,
          i = e ? (0, r.g6)(e.id, 1e5, {}).tipo : null,
          n = s ? Math.min(...s.tramos.map((a) => a.tipo)) : null,
          t = s?.tramos.find((a) => a.tipo === n)?.hasta ?? null,
          l = a.hipoteca;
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
              ...(s && null !== i && null !== n && n < i
                ? [
                    {
                      id: 'itp-joven',
                      t: 'Aprovecha tu rebaja de impuestos',
                      d: `En ${/^(Comunidad|Comunitat|Región)/.test(e.nombre) ? 'la ' : ''}${e.nombre}, por tener menos de 35, el ITP puede bajar del ${o(i)} al ${o(n)}${t ? ` (pisos de hasta ${t.toLocaleString('es-ES', { useGrouping: 'always' })} €)` : ''} si cumples los requisitos. Compru\xe9balo en tu presupuesto.`,
                      href: '/presupuesto',
                      cta: 'Ver mi rebaja',
                    },
                  ]
                : []),
              ...(l && a.menor35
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
      function t(a) {
        return i.find((e) => e.id === a)?.fase ?? 'prepara';
      }
      function l(a, e, s) {
        let r = Math.max(
          0,
          a.findIndex((a) => a.id === s),
        );
        for (let s of [...a.slice(r), ...a.slice(0, r)]) {
          let a = s.tareas.find((a) => !e.has(a.id));
          if (a) return { fase: s, tarea: a };
        }
        return null;
      }
      let d = r.VG.map((a) => ({ id: a.id, nombre: a.nombre }));
    },
  },
]);
