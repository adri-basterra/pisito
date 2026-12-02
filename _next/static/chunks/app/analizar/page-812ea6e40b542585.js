(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3429],
  {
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
    1817: (e, a, s) => {
      'use strict';
      s.d(a, { t: () => l });
      var r = s(5155),
        i = s(9977),
        n = s(3956);
      function l({ className: e = '' }) {
        return (0, r.jsxs)('p', {
          className: `lp-sello ${e}`,
          children: [(0, r.jsx)(i.I, { name: 'shield', size: 16 }), ' ', n.vx.sello],
        });
      }
    },
    2481: (e, a, s) => {
      Promise.resolve().then(s.bind(s, 7285));
    },
    2540: (e, a, s) => {
      'use strict';
      s.d(a, { B: () => r, e: () => i });
      let r = 0.1,
        i = [
          {
            id: 'hipoteca',
            icon: 'bank',
            t: 'Si no te dan la hipoteca, recuperas la se\xf1al',
            por: 'Es la m\xe1s importante en una primera compra. Sin ella, si el banco dice que no, pierdes la se\xf1al.',
            texto:
              'La compraventa queda condicionada a que la parte compradora obtenga un pr\xe9stamo hipotecario de al menos [importe] € antes del [fecha]. Si no lo obtiene, acredit\xe1ndolo con la denegaci\xf3n de al menos dos entidades, el contrato quedar\xe1 sin efecto y la parte vendedora devolver\xe1 \xedntegramente las cantidades entregadas en un plazo de 7 d\xedas.',
          },
          {
            id: 'tasacion',
            icon: 'scale',
            t: 'Si el banco tasa por debajo, puedes salir',
            por: 'El banco presta sobre el menor valor entre precio y tasaci\xf3n. Si tasa bajo, tendr\xedas que poner t\xfa la diferencia.',
            texto:
              'Si la tasaci\xf3n realizada para el pr\xe9stamo resulta inferior al precio pactado, la parte compradora podr\xe1 resolver el contrato con devoluci\xf3n \xedntegra de las cantidades entregadas, salvo que ambas partes acuerden un nuevo precio.',
          },
          {
            id: 'cargas',
            icon: 'shield',
            t: 'Libre de cargas, deudas y ocupantes',
            por: 'Que el piso llegue a la notar\xeda sin hipotecas, embargos ni inquilinos. Compru\xe9balo con la nota simple.',
            texto:
              'La vivienda se transmitir\xe1 libre de cargas, grav\xe1menes, embargos, arrendatarios y ocupantes, y al corriente del IBI. Cualquier carga existente ser\xe1 cancelada por la parte vendedora, a su costa, antes o en el acto de la escritura.',
          },
          {
            id: 'comunidad',
            icon: 'users',
            t: 'Comunidad al corriente y derramas para el vendedor',
            por: 'Las deudas con la comunidad pueden pasar al nuevo due\xf1o. Y una derrama aprobada no la deber\xedas pagar t\xfa.',
            texto:
              'Antes de la escritura, la parte vendedora entregar\xe1 certificado del secretario de la comunidad de estar al corriente de pago. Las derramas aprobadas antes de la firma de este contrato ser\xe1n a cargo de la parte vendedora.',
          },
          {
            id: 'plusvalia',
            icon: 'euro',
            t: 'La plusval\xeda municipal la paga el vendedor',
            por: 'Es lo que dice la ley, pero algunos contratos intentan pas\xe1rtela a ti.',
            texto:
              'Los gastos e impuestos se pagar\xe1n seg\xfan la ley. El impuesto sobre el incremento de valor de los terrenos (plusval\xeda municipal) ser\xe1 a cargo de la parte vendedora.',
          },
          {
            id: 'fecha',
            icon: 'calendar',
            t: 'Fecha l\xedmite para firmar y entregar llaves',
            por: 'Sin fecha, la operaci\xf3n se puede alargar y t\xfa sigues pagando alquiler.',
            texto:
              'La escritura p\xfablica se firmar\xe1 como m\xe1ximo el [fecha] ante el notario que elija la parte compradora. Las llaves se entregar\xe1n en el acto de la firma.',
          },
          {
            id: 'estado',
            icon: 'home',
            t: 'El piso, como lo visitaste',
            por: 'Para que no falten electrodom\xe9sticos ni aparezcan desperfectos el d\xeda de la entrega.',
            texto:
              'La vivienda se entregar\xe1 en el mismo estado en que se visit\xf3, con sus instalaciones en funcionamiento y con el mobiliario que figura en el inventario anexo.',
          },
        ];
    },
    5003: (e, a, s) => {
      'use strict';
      s.d(a, { W: () => l });
      var r = s(5155),
        i = s(2619),
        n = s.n(i);
      function l(e) {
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
    7285: (e, a, s) => {
      'use strict';
      s.d(a, { Analizador: () => eh });
      var r = s(5155),
        i = s(4911);
      let n =
        'Piso en venta en Cruz de Humilladero\nM\xe1laga\n189.000 €\n52 m\xb2 2 hab. Planta 3\xaa exterior sin ascensor\nPiso para actualizar, ideal para entrar a vivir y reformar a tu gusto.\nCaracter\xedsticas b\xe1sicas\n52 m\xb2 construidos, 45 m\xb2 \xfatiles\n2 habitaciones, 1 ba\xf1o\nSegunda mano/para reformar\nConstruido en 1974\nCertificado energ\xe9tico\nConsumo: 260 kWh/m\xb2 a\xf1o E\nPrecio: 189.000 € \xb7 3.635 €/m\xb2\nGastos de comunidad 40 €/mes\nLos honorarios de la agencia no est\xe1n incluidos en el precio.';
      var l = s(2540),
        o = s(2115),
        t = s(2619),
        c = s.n(t),
        d = s(9646),
        p = s(7089),
        u = s(3417),
        m = s(8913),
        h = s(9977),
        x = s(5003),
        j = s(7771),
        f = s(4225),
        b = s(7594),
        g = s(3956);
      function v({ oscuro: e = !1 }) {
        return (0, r.jsxs)('p', {
          className: `aviso-pago${e ? ' oscuro' : ''}`,
          children: [
            'Al pagar aceptas los ',
            (0, r.jsx)(c(), { href: '/legal/terminos', children: 't\xe9rminos' }),
            ' y pides empezar ya: renuncias a los 14 d\xedas de desistimiento, pero tienes ',
            g.vx.dias,
            ' d\xedas de devoluci\xf3n.',
          ],
        });
      }
      var N = s(1817);
      let y = {
          'segundo-analisis': {
            t: 'Desbloquea el informe completo',
            d: `Cu\xe1nto ofrecer, el coste real y cada alerta en euros. ${g.vx.promesa}`,
          },
          'funcion-premium': {
            t: 'Esta funci\xf3n es del plan Comprador',
            d: 'Desbloqu\xe9ala junto con an\xe1lisis ilimitados y todo lo dem\xe1s.',
          },
        },
        k = [
          'Cu\xe1nto ofrecer: inicial, objetivo y techo',
          'Pisos ilimitados',
          'Alertas con su impacto en euros',
          'Preguntas, checklist y mensaje de oferta',
        ];
      function z({ motivo: e, onClose: a }) {
        let s = (0, o.useId)(),
          i = (0, o.useRef)(null),
          n = y[e];
        return (
          (0, o.useEffect)(() => {
            let e = document.activeElement,
              s = i.current,
              r = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            let n = () =>
              Array.from(
                s?.querySelectorAll(
                  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
                ) ?? [],
              );
            function l(e) {
              if (('Escape' === e.key && a && (e.preventDefault(), a()), 'Tab' === e.key)) {
                let a = n();
                if (0 === a.length) return;
                let s = a[0],
                  r = a[a.length - 1];
                e.shiftKey && document.activeElement === s
                  ? (e.preventDefault(), r.focus())
                  : e.shiftKey || document.activeElement !== r || (e.preventDefault(), s.focus());
              }
            }
            return (
              (s?.querySelector('.pw-cta') ?? n()[0])?.focus(),
              document.addEventListener('keydown', l),
              () => {
                (document.removeEventListener('keydown', l),
                  (document.body.style.overflow = r),
                  e?.focus?.());
              }
            );
          }, [a]),
          (0, r.jsx)('div', {
            className: 'pw-overlay',
            onClick: (e) => e.target === e.currentTarget && a?.(),
            children: (0, r.jsxs)('div', {
              ref: i,
              className: 'pw',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-labelledby': `${s}-t`,
              'aria-describedby': `${s}-d`,
              'data-motivo': e,
              children: [
                (0, r.jsx)('div', { className: 'pw-grab', 'aria-hidden': 'true' }),
                a &&
                  (0, r.jsx)('button', {
                    type: 'button',
                    className: 'pw-close',
                    onClick: a,
                    'aria-label': 'Cerrar',
                    children: (0, r.jsx)(h.I, { name: 'x', size: 20 }),
                  }),
                (0, r.jsx)('span', {
                  className: 'icon-box',
                  children: (0, r.jsx)(h.I, { name: 'lock', size: 22 }),
                }),
                (0, r.jsx)('h2', { id: `${s}-t`, children: n.t }),
                (0, r.jsx)('p', { id: `${s}-d`, className: 'muted', children: n.d }),
                (0, r.jsx)('ul', {
                  className: 'pw-benefits',
                  children: k.map((e) =>
                    (0, r.jsxs)(
                      'li',
                      {
                        children: [
                          (0, r.jsx)(h.I, { name: 'check', size: 16, stroke: 2.5 }),
                          ' ',
                          e,
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, r.jsxs)('div', {
                  className: 'pw-plans',
                  children: [
                    (0, r.jsxs)(b.CheckoutLink, {
                      plan: 'mensual',
                      origen: `paywall-${e}`,
                      className: 'pw-plan featured',
                      children: [
                        (0, r.jsx)('span', { className: 'pw-tag', children: 'Para empezar' }),
                        (0, r.jsx)('span', {
                          className: 'pw-plan-n',
                          children: f.sd.mensual.nombre,
                        }),
                        (0, r.jsxs)('span', {
                          className: 'pw-plan-p',
                          children: [
                            (0, r.jsx)('b', { children: (0, g.zv)((0, g.vR)(f.sd.mensual.eur)) }),
                            g.oW.activo &&
                              (0, r.jsxs)(r.Fragment, {
                                children: [
                                  ' ',
                                  (0, r.jsxs)('s', { children: [f.sd.mensual.eur, ' €'] }),
                                  ' el primer mes',
                                ],
                              }),
                          ],
                        }),
                        (0, r.jsxs)('span', {
                          className: 'pw-plan-s',
                          children: [
                            (0, r.jsx)('b', { children: '30 d\xedas de acceso' }),
                            ' \xb7 despu\xe9s ',
                            f.sd.mensual.eur,
                            ' € al mes \xb7 cancela con un clic',
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)(b.CheckoutLink, {
                      plan: 'pase',
                      origen: `paywall-${e}`,
                      className: 'pw-plan',
                      children: [
                        (0, r.jsx)('span', { className: 'pw-plan-n', children: f.sd.pase.nombre }),
                        (0, r.jsxs)('span', {
                          className: 'pw-plan-p',
                          children: [
                            (0, r.jsx)('b', { children: (0, g.zv)((0, g.vR)(f.sd.pase.eur)) }),
                            g.oW.activo &&
                              (0, r.jsxs)(r.Fragment, {
                                children: [
                                  ' ',
                                  (0, r.jsxs)('s', { children: [f.sd.pase.eur, ' €'] }),
                                  ' hoy',
                                ],
                              }),
                          ],
                        }),
                        (0, r.jsxs)('span', {
                          className: 'pw-plan-s',
                          children: [
                            (0, r.jsxs)('b', { children: [f.sd.pase.dias, ' d\xedas de acceso'] }),
                            ' \xb7 despu\xe9s ',
                            f.sd.pase.eur,
                            ' € cada ',
                            f.sd.pase.dias,
                            ' d\xedas \xb7 cancela con un clic',
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsxs)(b.CheckoutLink, {
                  plan: 'mensual',
                  origen: `paywall-${e}-cta`,
                  className: 'btn btn-lg btn-primary pw-cta',
                  children: [
                    'Desbloquear por ',
                    (0, g.zv)((0, g.vR)(f.sd.mensual.eur)),
                    ' ',
                    (0, r.jsx)(h.I, { name: 'arrow', size: 18, className: 'icon-move' }),
                  ],
                }),
                (0, r.jsx)(N.t, {}),
                (0, r.jsx)(v, {}),
                (0, r.jsxs)('p', {
                  className: 'pw-foot',
                  children: [
                    (0, r.jsx)(h.I, { name: 'shield', size: 14 }),
                    ' IVA incluido \xb7 Pago seguro con Stripe \xb7 ',
                    (0, r.jsx)(c(), { href: '/academia', children: 'Comparar planes' }),
                  ],
                }),
              ],
            }),
          })
        );
      }
      var I = s(5690);
      let w = {
        'idealista.com': 'Idealista',
        'fotocasa.es': 'Fotocasa',
        'habitaclia.com': 'Habitaclia',
        'pisos.com': 'pisos.com',
        'yaencontre.com': 'yaencontre',
      };
      function C(e) {
        let a = e.match(/https?:\/\/[^\s<>"'«»]+/i);
        return a ? a[0].replace(/[).,;:!?]+$/, '') : null;
      }
      let S = { lado: 1600, calidad: 0.8, totalMax: 4194304 };
      async function M(e, a = S.lado, s = S.calidad) {
        let r;
        try {
          r = await createImageBitmap(e, { imageOrientation: 'from-image' });
        } catch {
          r = await new Promise((a, s) => {
            let r = URL.createObjectURL(e),
              i = new Image();
            ((i.onload = () => {
              (URL.revokeObjectURL(r), a(i));
            }),
              (i.onerror = () => {
                (URL.revokeObjectURL(r), s(Error('imagen')));
              }),
              (i.src = r));
          });
        }
        let i = Math.min(1, a / Math.max(r.width, r.height)),
          n = Math.max(1, Math.round(r.width * i)),
          l = Math.max(1, Math.round(r.height * i)),
          o = document.createElement('canvas');
        ((o.width = n), (o.height = l));
        let t = o.getContext('2d');
        if (!t) throw Error('canvas');
        ((t.fillStyle = '#fff'),
          t.fillRect(0, 0, n, l),
          t.drawImage(r, 0, 0, n, l),
          'close' in r && r.close());
        let c = await new Promise((e) => o.toBlob(e, 'image/jpeg', s));
        if (!c) throw Error('jpeg');
        return c;
      }
      var T = s(4088);
      let P = {
          enlace: (0, r.jsx)(h.I, { name: 'link', size: 22 }),
          capturas: (0, r.jsx)(h.I, { name: 'image', size: 22 }),
          texto: (0, r.jsx)(h.I, { name: 'text', size: 22 }),
        },
        F = { enlace: 'Enlace', capturas: 'Capturas', texto: 'Texto' },
        $ = {
          enlace:
            'Idealista, Fotocasa, Habitaclia… Lo analizamos a fondo: precio, gastos, estado y riesgos.',
          capturas: 'Hasta 4: precio, caracter\xedsticas y descripci\xf3n.',
          texto: 'Selecciona todo el anuncio, copia y p\xe9galo.',
        };
      function L(e) {
        let [a, s] = (0, o.useState)('enlace'),
          [i, n] = (0, o.useState)(''),
          [l, t] = (0, o.useState)([]),
          [c, d] = (0, o.useState)(null),
          [p, u] = (0, o.useState)(null),
          [m, x] = (0, o.useState)(null),
          [j, b] = (0, o.useState)(!1),
          g = (0, o.useRef)(null),
          v = (0, o.useRef)([]);
        function N(e) {
          (s(e), u(null));
        }
        ((v.current = l),
          (0, o.useEffect)(
            () => (
              fetch('/api/leer-capturas', { cache: 'no-store' })
                .then((e) => e.json())
                .then((e) => x(!!e?.disponible))
                .catch(() => x(!1)),
              () => v.current.forEach((e) => URL.revokeObjectURL(e.url))
            ),
            [],
          ));
        let y = (0, o.useRef)(0);
        (0, o.useEffect)(() => () => void (y.current += 1), []);
        let k = (0, o.useRef)(!1);
        (0, o.useEffect)(() => {
          e.urlInicial &&
            !k.current &&
            ((k.current = !0), s('enlace'), n(C(e.urlInicial) ?? e.urlInicial), E(e.urlInicial));
        }, [e.urlInicial]);
        let z = e.onLeyendo;
        (0, o.useEffect)(() => {
          z?.('enlace' === c || 'capturas' === c);
        }, [c, z]);
        let I = !1 === m,
          L = I
            ? { label: 'Pegar texto', modo: 'texto' }
            : { label: 'Subir capturas', modo: 'capturas' },
          A = e.ocupado || null !== c;
        async function E(a) {
          let s = a.trim(),
            r = C(s);
          if (!r)
            return void (s.length >= 40
              ? (e.setTexto(s), N('texto'), e.onTexto(s, 'texto'))
              : u({ texto: 'Pega el enlace completo del anuncio (empieza por https://).' }));
          if (
            !(function (e) {
              let a;
              if ('string' != typeof e || e.length > 2048) return { ok: !1 };
              try {
                a = new URL(e.trim());
              } catch {
                return { ok: !1 };
              }
              if (
                ('http:' === a.protocol && (a.protocol = 'https:'),
                'https:' !== a.protocol || a.username || a.password || a.port)
              )
                return { ok: !1 };
              let s = (function (e) {
                let a = e.toLowerCase().replace(/\.$/, '');
                for (let e of Object.keys(w)) if (a === e || a.endsWith(`.${e}`)) return e;
                return null;
              })(a.hostname);
              if (!s) return { ok: !1 };
              for (let e of ((a.hash = ''), [...a.searchParams.keys()]))
                /^(utm_|fbclid$|gclid$|xts$|xtor$)/i.test(e) && a.searchParams.delete(e);
              return { ok: !0, url: a, dominio: s, portal: w[s] };
            })(r).ok
          )
            return void u({ texto: 'Ese enlace no es de un portal que podamos leer.', accion: L });
          (u(null), d('enlace'));
          let i = ++y.current;
          try {
            let a = await fetch('/api/leer-anuncio', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ url: r, plan: 'gratis' !== (0, f.A7)() }),
              }),
              s = await a.json().catch(() => ({}));
            if (i !== y.current) return;
            s.bloqueado
              ? u({
                  texto: I
                    ? `${s.portal} no deja leer el enlace: copia y pega el texto del anuncio.`
                    : `${s.portal} no deja leer el enlace: haz 2–3 capturas del anuncio y s\xfabelas.`,
                  accion: L,
                })
              : a.ok && s.piso
                ? e.onPiso(s.piso, Array.isArray(s.observaciones) ? s.observaciones : [], {
                    origen: 'enlace',
                    parcial: 'busqueda' === s.fuente,
                  })
                : a.ok && 'string' == typeof s.texto
                  ? e.onTexto(s.texto, 'enlace', 'string' == typeof s.foto ? s.foto : null)
                  : 'limite' === s.motivo
                    ? u({ texto: 'Demasiados intentos: espera un minuto.', accion: L })
                    : 'sin-datos' === s.motivo
                      ? u({ texto: 'No vemos un anuncio en ese enlace.', accion: L })
                      : u({ texto: 'No hemos podido abrir el enlace.', accion: L });
          } catch {
            i === y.current &&
              u({ texto: 'Sin conexi\xf3n: revisa tu internet y prueba otra vez.' });
          } finally {
            i === y.current && d(null);
          }
        }
        (0, o.useEffect)(() => {
          if ('enlace' !== c) return b(!1);
          let e = setTimeout(() => b(!0), 3e3);
          return () => clearTimeout(e);
        }, [c]);
        let q = (0, o.useRef)(null);
        async function R() {
          if (A) return;
          let e = '';
          try {
            e = (await navigator.clipboard?.readText?.()) ?? '';
          } catch {}
          let a = C(e);
          if (a) {
            (n(a), E(e));
            return;
          }
          (q.current?.focus(),
            u({
              texto: e
                ? 'No vemos un link en lo que has copiado: copia el enlace del anuncio.'
                : 'Mant\xe9n pulsado el recuadro y elige Pegar.',
            }));
        }
        async function D(e) {
          if (!e?.length) return;
          let a = 4 - l.length,
            s = Array.from(e)
              .filter((e) => e.type.startsWith('image/') || !e.type)
              .slice(0, a);
          if (
            (u(e.length > a ? { texto: 'M\xe1ximo 4 capturas: hemos cogido las primeras.' } : null),
            !s.length)
          )
            return;
          d('preparando');
          let r = [];
          for (let e of s)
            try {
              let a = await M(e);
              r.push({
                id: `${Date.now()}-${Math.random()}`,
                original: e,
                blob: a,
                url: URL.createObjectURL(a),
              });
            } catch {
              u({ texto: 'Una de las im\xe1genes no se puede abrir: prueba con otra captura.' });
            }
          (t((e) => [...e, ...r].slice(0, 4)), d(null), g.current && (g.current.value = ''));
        }
        async function O() {
          if (l.length) {
            (u(null), d('capturas'));
            try {
              let a = l.map((e) => e.blob);
              a.reduce((e, a) => e + a.size, 0) > S.totalMax &&
                (a = await Promise.all(l.map((e) => M(e.original, 1280, 0.6))));
              let s = new FormData();
              a.forEach((e, a) => s.append('imagenes', e, `captura-${a + 1}.jpg`));
              let r = await fetch('/api/leer-capturas', { method: 'POST', body: s }),
                i = await r.json().catch(() => ({}));
              if (503 === r.status || i.sinIA)
                (x(!1),
                  u({
                    texto: 'La lectura de capturas llega pronto: de momento, pega el texto.',
                    accion: { label: 'Pegar texto', modo: 'texto' },
                  }));
              else if (r.ok && i.piso) {
                let a = i.piso.foto ?? (await (0, T.t)(l[0].original).catch(() => null));
                e.onPiso(
                  { ...i.piso, foto: a },
                  Array.isArray(i.observaciones) ? i.observaciones : [],
                );
              } else
                u({
                  texto:
                    'string' == typeof i.error
                      ? i.error
                      : 'No hemos podido leer las capturas. Prueba otra vez.',
                  accion: { label: 'Pegar texto', modo: 'texto' },
                });
            } catch {
              u({ texto: 'Sin conexi\xf3n: revisa tu internet y prueba otra vez.' });
            } finally {
              d(null);
            }
          }
        }
        let U =
          'enlace' === c
            ? 'Leyendo el enlace…'
            : 'preparando' === c
              ? 'Preparando capturas…'
              : 'capturas' === c
                ? 'Leyendo capturas…'
                : null;
        return (0, r.jsxs)('form', {
          className: 'card no-print entrada',
          onSubmit: function (s) {
            (s.preventDefault(),
              A ||
                ('enlace' === a
                  ? E(i)
                  : 'capturas' === a
                    ? O()
                    : (function () {
                        let a = e.texto.trim(),
                          s = C(a);
                        if (s && a.length < s.length + 40) {
                          (n(s), N('enlace'), E(s));
                          return;
                        }
                        if (a.length < 40)
                          return u({
                            texto: 'Pega el texto completo: precio, metros y descripci\xf3n.',
                          });
                        (u(null), e.onTexto(a, 'texto'));
                      })()));
          },
          'aria-busy': A,
          children: [
            (0, r.jsxs)('h2', {
              className: 'form-section-title',
              children: [(0, r.jsx)('span', { className: 'n', children: '1' }), ' Tu anuncio'],
            }),
            (0, r.jsx)('div', {
              className: 'entrada-tabs',
              role: 'tablist',
              'aria-label': 'C\xf3mo nos das el anuncio',
              children: ['enlace', 'capturas'].map((e) =>
                (0, r.jsxs)(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    id: `tab-${e}`,
                    'aria-selected': a === e,
                    'aria-controls': 'panel-entrada',
                    className: 'entrada-tab',
                    onClick: () => N(e),
                    children: [
                      P[e],
                      (0, r.jsx)('span', { children: F[e] }),
                      'capturas' === e &&
                        I &&
                        (0, r.jsx)('em', { className: 'entrada-pronto', children: 'Pronto' }),
                    ],
                  },
                  e,
                ),
              ),
            }),
            (0, r.jsxs)('div', {
              id: 'panel-entrada',
              role: 'tabpanel',
              'aria-labelledby': 'texto' === a ? void 0 : `tab-${a}`,
              'aria-label': 'texto' === a ? 'Pegar el texto' : void 0,
              className: 'entrada-panel',
              children: [
                'enlace' === a &&
                  (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsxs)('ol', {
                        className: 'compartir-pasos',
                        'aria-label': 'C\xf3mo traer el anuncio',
                        children: [
                          (0, r.jsxs)('li', {
                            children: [
                              (0, r.jsx)(h.I, { name: 'share', size: 20 }),
                              (0, r.jsx)('span', { children: 'Comparte el anuncio' }),
                            ],
                          }),
                          (0, r.jsx)('li', {
                            'aria-hidden': 'true',
                            className: 'flecha',
                            children: (0, r.jsx)(h.I, { name: 'arrow', size: 16 }),
                          }),
                          (0, r.jsxs)('li', {
                            children: [
                              (0, r.jsx)(h.I, { name: 'copy', size: 20 }),
                              (0, r.jsx)('span', { children: 'Copia el enlace' }),
                            ],
                          }),
                          (0, r.jsx)('li', {
                            'aria-hidden': 'true',
                            className: 'flecha',
                            children: (0, r.jsx)(h.I, { name: 'arrow', size: 16 }),
                          }),
                          (0, r.jsxs)('li', {
                            children: [
                              (0, r.jsx)(h.I, { name: 'paste', size: 20 }),
                              (0, r.jsx)('span', { children: 'P\xe9galo aqu\xed' }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)('div', {
                        className: 'field',
                        children: [
                          (0, r.jsx)('label', {
                            htmlFor: 'url',
                            className: 'entrada-label',
                            children: 'Pega el link del anuncio',
                          }),
                          (0, r.jsx)('input', {
                            ref: q,
                            id: 'url',
                            className: 'input',
                            type: 'text',
                            inputMode: 'url',
                            autoComplete: 'off',
                            autoCapitalize: 'off',
                            spellCheck: !1,
                            placeholder: 'Pega el link de Idealista, Fotocasa…',
                            value: i,
                            onChange: (e) => {
                              (n(e.target.value), 'enlace' === c && ((y.current += 1), d(null)));
                            },
                            onPaste: (e) => {
                              let a = e.clipboardData.getData('text'),
                                s = a ? C(a) : null;
                              s && !A && (e.preventDefault(), n(s), E(a));
                            },
                          }),
                        ],
                      }),
                    ],
                  }),
                'capturas' === a &&
                  (I
                    ? (0, r.jsx)('p', {
                        className: 'entrada-vacio',
                        children: 'Muy pronto podr\xe1s subir capturas.',
                      })
                    : (0, r.jsxs)(r.Fragment, {
                        children: [
                          (0, r.jsx)('input', {
                            ref: g,
                            id: 'fotos',
                            className: 'sr-only',
                            type: 'file',
                            accept: 'image/*',
                            multiple: !0,
                            onChange: (e) => void D(e.target.files),
                            disabled: A,
                          }),
                          l.length > 0 &&
                            (0, r.jsx)('ul', {
                              className: 'capturas-grid',
                              'aria-label': 'Capturas elegidas',
                              children: l.map((e, a) =>
                                (0, r.jsxs)(
                                  'li',
                                  {
                                    className: 'captura',
                                    children: [
                                      (0, r.jsx)('img', { src: e.url, alt: `Captura ${a + 1}` }),
                                      (0, r.jsx)('button', {
                                        type: 'button',
                                        className: 'captura-x',
                                        onClick: () => {
                                          var a;
                                          return (
                                            (a = e.id),
                                            void t((e) => {
                                              let s = e.find((e) => e.id === a);
                                              return (
                                                s && URL.revokeObjectURL(s.url),
                                                e.filter((e) => e.id !== a)
                                              );
                                            })
                                          );
                                        },
                                        'aria-label': `Quitar captura ${a + 1}`,
                                        disabled: A,
                                        children: (0, r.jsx)(h.I, { name: 'x', size: 16 }),
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          l.length < 4 &&
                            (0, r.jsxs)('label', {
                              htmlFor: 'fotos',
                              className: `dropzone ${l.length ? 'mini' : ''}`,
                              'aria-disabled': A,
                              children: [
                                (0, r.jsx)(h.I, { name: 'plus', size: 20 }),
                                l.length ? 'A\xf1adir otra' : 'Elegir capturas',
                              ],
                            }),
                        ],
                      })),
                'texto' === a &&
                  (0, r.jsxs)('div', {
                    className: 'field',
                    children: [
                      (0, r.jsx)('label', {
                        htmlFor: 'texto',
                        className: 'hp',
                        children: 'Texto del anuncio',
                      }),
                      (0, r.jsx)('textarea', {
                        id: 'texto',
                        className: 'input',
                        rows: 7,
                        placeholder:
                          'Piso en venta en …\n225.000 € \xb7 80 m\xb2 \xb7 3 hab.\n\nPega aqu\xed el anuncio',
                        value: e.texto,
                        onChange: (a) => e.setTexto(a.target.value),
                        style: { minHeight: 160 },
                      }),
                    ],
                  }),
                (0, r.jsx)('p', {
                  className: 'entrada-ayuda',
                  children: 'capturas' === a && I ? 'Mientras, pega el enlace o el texto.' : $[a],
                }),
              ],
            }),
            p &&
              (0, r.jsxs)('div', {
                className: 'entrada-aviso',
                role: 'alert',
                children: [
                  (0, r.jsx)(h.I, { name: 'info', size: 18 }),
                  (0, r.jsx)('span', { children: p.texto }),
                  p.accion &&
                    (0, r.jsx)('button', {
                      type: 'button',
                      className: 'btn btn-sm btn-secondary',
                      onClick: () => N(p.accion.modo),
                      children: p.accion.label,
                    }),
                ],
              }),
            (0, r.jsxs)('div', {
              className: 'btn-row entrada-acciones',
              children: [
                'enlace' === a &&
                  !i.trim() &&
                  !A &&
                  (0, r.jsxs)('button', {
                    type: 'button',
                    className: 'btn btn-lg btn-primary',
                    onClick: () => void R(),
                    children: [(0, r.jsx)(h.I, { name: 'paste', size: 20 }), ' Pegar link'],
                  }),
                !('capturas' === a && I) &&
                  !('enlace' === a && !i.trim() && !A) &&
                  (0, r.jsx)('button', {
                    className: 'btn btn-lg btn-primary',
                    type: 'submit',
                    disabled:
                      A ||
                      ('enlace' === a ? !i.trim() : 'capturas' === a ? !l.length : !e.texto.trim()),
                    children: U
                      ? (0, r.jsxs)(r.Fragment, {
                          children: [
                            (0, r.jsx)('span', {
                              className: 'spinner spinner-sm',
                              'aria-hidden': 'true',
                            }),
                            ' ',
                            U,
                          ],
                        })
                      : (0, r.jsxs)(r.Fragment, {
                          children: [
                            'Analizar piso ',
                            (0, r.jsx)(h.I, { name: 'arrow', size: 18, className: 'icon-move' }),
                          ],
                        }),
                  }),
                'capturas' === a &&
                  I &&
                  (0, r.jsx)('button', {
                    type: 'button',
                    className: 'btn btn-lg btn-secondary',
                    onClick: () => N('texto'),
                    children: 'Pegar texto',
                  }),
                'texto' === a
                  ? (0, r.jsxs)('button', {
                      type: 'button',
                      className: 'linklike',
                      onClick: () => N('enlace'),
                      children: [
                        (0, r.jsx)(h.I, { name: 'paste', size: 16 }),
                        ' Mejor, pegar el link',
                      ],
                    })
                  : (0, r.jsxs)('button', {
                      type: 'button',
                      className: 'linklike',
                      onClick: () => N('texto'),
                      children: [
                        (0, r.jsx)(h.I, { name: 'file', size: 16 }),
                        ' Otras opciones: pegar el texto',
                      ],
                    }),
                (0, r.jsxs)('button', {
                  type: 'button',
                  className: 'linklike',
                  onClick: () => {
                    (e.setTexto(e.ejemplo), N('texto'));
                  },
                  children: [
                    (0, r.jsx)(h.I, { name: 'spark', size: 16 }),
                    ' Probar con un ejemplo',
                  ],
                }),
              ],
            }),
            'capturas' === c &&
              (0, r.jsx)('p', {
                className: 'entrada-ayuda',
                role: 'status',
                children: 'Suele tardar unos 15 segundos.',
              }),
            'enlace' === c &&
              j &&
              (0, r.jsx)('p', {
                className: 'entrada-ayuda',
                role: 'status',
                children: 'Este portal es lento: puede tardar hasta 30 segundos.',
              }),
          ],
        });
      }
      let A = (e) => (e ? e.split('-').reverse().join('/') : null);
      function E(e) {
        let a = e.referencia,
          s = a?.municipio ?? e.municipio;
        if (!a || !e.precioM2)
          return (0, r.jsxs)('section', {
            id: e.id,
            className: 'card valor-zona',
            style: { scrollMarginTop: 96 },
            children: [
              (0, r.jsxs)('h2', {
                className: 'valor-titulo',
                children: [
                  (0, r.jsx)(h.I, { name: 'scale', size: 20 }),
                  ' ',
                  s ? `Lo que vale en ${s}` : 'Lo que vale en la zona',
                ],
              }),
              (0, r.jsx)('p', {
                className: 'small muted',
                style: { margin: 0 },
                children: e.precioM2
                  ? 'Sin dato oficial de esta zona. A\xf1ade el precio medio de tu barrio arriba para compararlo.'
                  : 'A\xf1ade los metros para compararlo con la zona.',
              }),
            ],
          });
        let n = Math.max(e.precioM2, a.eurM2),
          l = a.pct > 0.03,
          o = a.pct < -0.03,
          t =
            'tasacion' === a.tipo
              ? (0, r.jsx)(i.Termino, { id: 'tasado', children: 'Valor tasado medio' })
              : 'comparables' === a.tipo
                ? `Tus ${a.n} pisos de la zona`
                : 'Precio de tu zona';
        return (0, r.jsxs)('section', {
          id: e.id,
          className: 'card valor-zona',
          style: { scrollMarginTop: 96 },
          children: [
            (0, r.jsxs)('h2', {
              className: 'valor-titulo',
              children: [(0, r.jsx)(h.I, { name: 'scale', size: 20 }), ' Lo que vale en ', s],
            }),
            (0, r.jsxs)('div', {
              className: 'valor-barras',
              children: [
                (0, r.jsxs)('div', {
                  className: 'valor-fila',
                  children: [
                    (0, r.jsx)('span', { children: 'Precio pedido' }),
                    (0, r.jsxs)('b', { children: [(0, m.Fb)(e.precioM2), '/m\xb2'] }),
                    (0, r.jsx)('i', {
                      className: `valor-barra pedido ${l ? 'caro' : ''}`,
                      style: { width: `${(e.precioM2 / n) * 100}%` },
                    }),
                  ],
                }),
                (0, r.jsxs)('div', {
                  className: 'valor-fila',
                  children: [
                    (0, r.jsx)('span', { children: t }),
                    (0, r.jsxs)('b', { children: [(0, m.Fb)(a.eurM2), '/m\xb2'] }),
                    (0, r.jsx)('i', {
                      className: 'valor-barra ref',
                      style: { width: `${(a.eurM2 / n) * 100}%` },
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('p', {
              className: `valor-frase ${l ? 'ko' : 'ok'}`,
              children: l
                ? `Pagar\xedas ${(0, m.Fb)(a.diferencia)} m\xe1s que ${'tasacion' === a.tipo ? 'la media tasada' : 'el precio de tu zona'}.`
                : o
                  ? `Est\xe1 ${(0, m.Fb)(-a.diferencia)} por debajo de ${'tasacion' === a.tipo ? 'la media tasada' : 'tu zona'}.`
                  : 'Est\xe1 en precio.',
            }),
            'tasacion' === a.tipo &&
              (0, r.jsxs)('p', {
                className: 'valor-fuente',
                children: [
                  'Media de todo ',
                  s,
                  ': tu barrio puede variar. Valor tasado medio de vivienda libre, ',
                  ((e) => {
                    let a = e?.match(/^(\d)T (\d{4})$/);
                    return a ? `${a[1]}.\xba trimestre de ${a[2]}` : (e ?? '');
                  })(a.periodo),
                  a.tasaciones ? ` (${a.tasaciones.toLocaleString('es-ES')} tasaciones)` : '',
                  '. Fuente:',
                  ' ',
                  (0, r.jsx)('a', {
                    href: a.url,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    children: 'Ministerio de Vivienda y Agenda Urbana',
                  }),
                  A(a.actualizado) ? `, actualizado el ${A(a.actualizado)}` : '',
                  '.',
                ],
              }),
          ],
        });
      }
      var q = s(195),
        R = s(7582);
      let D = {
        verde: {
          t: 'Te lo puedes permitir',
          d: 'Entra en tu presupuesto: cuota de hasta el 30% de tus ingresos y colch\xf3n intacto.',
          icon: 'check',
        },
        ambar: {
          t: 'Justo',
          d: 'La cuota quedar\xeda entre el 30% y el 35% de tus ingresos. Lo aprobar\xeda un banco, pero vas apretado.',
          icon: 'alert',
        },
        rojo: {
          t: 'No te lo recomendamos',
          d: 'No te llega sin tocar tu colch\xf3n o la cuota pasar\xeda del 35%.',
          icon: 'stop',
        },
      };
      function O({ precio: e, ccaa: a, conAgencia: s }) {
        let [i, n] = (0, o.useState)(void 0);
        if (
          ((0, o.useEffect)(() => {
            let r = (0, R.Up)();
            n(r ? (0, R.F7)(r, e, { ccaa: a, conAgencia: s }) : null);
          }, [e, a, s]),
          void 0 === i)
        )
          return null;
        if (null === i)
          return (0, r.jsxs)('div', {
            className: 'permitir permitir-vacio no-print',
            children: [
              (0, r.jsx)(h.I, { name: 'calc', size: 18 }),
              (0, r.jsx)('span', { children: '\xbfTe lo puedes permitir?' }),
              (0, r.jsxs)(c(), {
                href: '/presupuesto',
                className: 'linklike',
                children: [
                  'Calcula tu presupuesto (1 min) ',
                  (0, r.jsx)(h.I, { name: 'arrow', size: 16 }),
                ],
              }),
            ],
          });
        let l = D[i.semaforo];
        return (0, r.jsxs)('section', {
          className: `permitir s-${i.semaforo}`,
          'aria-label': '\xbfMe lo puedo permitir?',
          children: [
            (0, r.jsxs)('div', {
              className: 'permitir-head',
              children: [
                (0, r.jsx)('span', {
                  className: 'permitir-luz',
                  'aria-hidden': 'true',
                  children: (0, r.jsx)(h.I, { name: l.icon, size: 20 }),
                }),
                (0, r.jsxs)('div', {
                  children: [
                    (0, r.jsx)('div', {
                      className: 'permitir-k',
                      children: '\xbfMe lo puedo permitir?',
                    }),
                    (0, r.jsx)('div', { className: 'permitir-t', children: l.t }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)('p', {
              className: 'permitir-d',
              children: i.ok
                ? l.d
                : 'Con tu presupuesto a\xfan no salen los n\xfameros para comprar.',
            }),
            null !== i.ofrecer &&
              (0, r.jsxs)('p', {
                className: 'permitir-oferta',
                children: [
                  'Para entrar en tu presupuesto tendr\xedas que ofrecer ',
                  (0, r.jsx)('b', { children: (0, m.Fb)(i.ofrecer) }),
                  (0, r.jsxs)('span', {
                    children: [' (', Math.round(100 * i.rebaja), '% menos de lo que piden).'],
                  }),
                  i.rebaja > 0.15 &&
                    (0, r.jsx)('span', {
                      className: 'permitir-aviso',
                      children: ' Es mucho regatear: mejor busca pisos m\xe1s baratos.',
                    }),
                ],
              }),
            (0, r.jsxs)('p', {
              className: 'permitir-pie',
              children: [
                null === i.ofrecer && i.ok
                  ? (0, r.jsxs)(r.Fragment, {
                      children: [
                        'Tu precio recomendado aqu\xed: ',
                        (0, m.Fb)(i.precioRecomendado),
                        '. ',
                      ],
                    })
                  : null,
                (0, r.jsx)(c(), { href: '/presupuesto', children: 'Revisar mi presupuesto' }),
              ],
            }),
          ],
        });
      }
      var U = s(7928),
        B = s(9573),
        W = s(9463),
        V = s(4609),
        _ = s(120),
        G = s(2673);
      function H({ anio: e, riesgos: a }) {
        return a.length
          ? (0, r.jsxs)('section', {
              id: 'edificio',
              className: 'card',
              style: { scrollMarginTop: 96 },
              children: [
                (0, r.jsx)('div', {
                  className: 'sec-title',
                  children: (0, r.jsxs)('h2', {
                    children: [
                      (0, r.jsx)('span', {
                        className: 'icon-box',
                        children: (0, r.jsx)(h.I, { name: 'home', size: 20 }),
                      }),
                      'Tu edificio de ',
                      e,
                    ],
                  }),
                }),
                (0, r.jsx)('p', {
                  className: 'small muted',
                  style: { margin: '0 0 12px' },
                  children:
                    'Lo que no exig\xedan las normas de entonces. Toca cada punto para ver qu\xe9 pedir.',
                }),
                (0, r.jsx)('div', {
                  className: 'ed-lista',
                  children: a.map((e) =>
                    (0, r.jsxs)(
                      'details',
                      {
                        className: `ed-item ed-${e.nivel}`,
                        children: [
                          (0, r.jsxs)('summary', {
                            children: [
                              (0, r.jsx)(h.I, {
                                name:
                                  'ok' === e.nivel
                                    ? 'check'
                                    : 'info' === e.nivel
                                      ? 'info'
                                      : 'alert',
                                size: 18,
                              }),
                              (0, r.jsx)('span', { children: e.titulo }),
                              (0, r.jsx)(h.I, { name: 'plus', size: 16 }),
                            ],
                          }),
                          (0, r.jsx)('p', { children: e.detalle }),
                          (0, r.jsxs)('p', {
                            className: 'ed-pedir',
                            children: [
                              (0, r.jsx)(h.I, { name: 'message', size: 15 }),
                              ' ',
                              e.pedir,
                            ],
                          }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            })
          : null;
      }
      var K = s(7481);
      let J = { rojo: 'red', ambar: '', info: 'info', ok: 'ok' },
        Z = { rojo: 'stop', ambar: 'alert', info: 'info', ok: 'check' };
      function Q({ nota: e, m2: a, precio: s, onNota: n }) {
        let l = (0, o.useRef)(null),
          [t, c] = (0, o.useState)(!1),
          [d, p] = (0, o.useState)('');
        async function u(e) {
          if (e?.length) {
            (p(''), c(!0));
            try {
              let a = new FormData();
              for (let s of Array.from(e).slice(0, 4))
                a.append('archivos', 'application/pdf' === s.type ? s : await M(s), s.name);
              let s = await fetch('/api/leer-nota', { method: 'POST', body: a }),
                r = await s.json().catch(() => ({}));
              s.ok && r.nota
                ? n(r.nota)
                : p(r.error ?? 'No hemos podido leer la nota. Prueba otra vez.');
            } catch {
              p('Sin conexi\xf3n. Prueba otra vez.');
            } finally {
              (c(!1), l.current && (l.current.value = ''));
            }
          }
        }
        let x = e ? (0, K.A4)(e, { m2: a, precio: s }) : [],
          j = (0, K.PW)(e, { m2: a, precio: s })?.euros ?? 0;
        return (0, r.jsxs)('section', {
          id: 'nota-simple',
          className: 'card',
          style: { scrollMarginTop: 96 },
          children: [
            (0, r.jsx)('div', {
              className: 'sec-title',
              children: (0, r.jsxs)('h2', {
                children: [
                  (0, r.jsx)('span', {
                    className: 'icon-box',
                    children: (0, r.jsx)(h.I, { name: 'file', size: 20 }),
                  }),
                  (0, r.jsx)(i.Termino, { id: 'notaSimple', children: 'Nota simple' }),
                ],
              }),
            }),
            e
              ? (0, r.jsxs)(r.Fragment, {
                  children: [
                    j > 0 &&
                      (0, r.jsxs)('a', {
                        href: '#oferta-top',
                        className: 'ns-ahorro',
                        children: [
                          (0, r.jsx)(h.I, { name: 'euro', size: 20 }),
                          ' ',
                          (0, r.jsxs)('span', {
                            children: [
                              'Tu oferta ya baja ',
                              (0, r.jsx)('b', { children: (0, m.Fb)(j) }),
                              ' por los metros que no constan.',
                            ],
                          }),
                        ],
                      }),
                    (0, r.jsx)('ul', {
                      className: 'alert-list',
                      children: x.map((e) =>
                        (0, r.jsxs)(
                          'li',
                          {
                            className: `alert ${J[e.nivel]}`,
                            children: [
                              (0, r.jsx)('span', {
                                className: 'a-ic',
                                children: (0, r.jsx)(h.I, { name: Z[e.nivel], size: 20 }),
                              }),
                              (0, r.jsxs)('div', {
                                className: 'alert-head',
                                children: [
                                  (0, r.jsx)('strong', { children: e.titulo }),
                                  e.impacto &&
                                    (0, r.jsx)('span', {
                                      className: 'impact',
                                      children: e.impacto,
                                    }),
                                ],
                              }),
                              (0, r.jsx)('p', { children: e.detalle }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, r.jsxs)('p', {
                      className: 'small muted',
                      style: { margin: '10px 0 0' },
                      children: [
                        'Lectura orientativa de la nota. Antes de firmar, que el notario revise una nota actualizada.',
                        ' ',
                        (0, r.jsx)('button', {
                          type: 'button',
                          className: 'linklike no-print',
                          onClick: () => n(null),
                          children: 'Subir otra',
                        }),
                      ],
                    }),
                  ],
                })
              : (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)('p', {
                      className: 'small muted',
                      style: { margin: '0 0 12px' },
                      children:
                        'Comprobamos si tiene cargas y si los metros cuadran con el anuncio. Si faltan metros, bajamos tu oferta. P\xeddela a la agencia o en registradores.org.',
                    }),
                    (0, r.jsx)('input', {
                      ref: l,
                      type: 'file',
                      accept: 'application/pdf,image/*',
                      multiple: !0,
                      hidden: !0,
                      onChange: (e) => u(e.target.files),
                    }),
                    (0, r.jsxs)('button', {
                      type: 'button',
                      className: 'btn btn-primary no-print',
                      onClick: () => l.current?.click(),
                      disabled: t,
                      children: [
                        (0, r.jsx)(h.I, { name: t ? 'clock' : 'file', size: 18 }),
                        ' ',
                        t ? 'Leyendo la nota…' : 'Subir nota simple (PDF o fotos)',
                      ],
                    }),
                    d &&
                      (0, r.jsx)('p', { className: 'msg-err small', role: 'alert', children: d }),
                    (0, r.jsx)('p', {
                      className: 'small muted',
                      style: { margin: '10px 0 0' },
                      children: 'No guardamos el documento ni los nombres de los titulares.',
                    }),
                  ],
                }),
          ],
        });
      }
      var X = s(2229),
        Y = s(2477),
        ee = s(5857),
        ea = s(9350),
        es = s(4483),
        er = s(6739);
      let ei = (0, p.U)(''),
        en = (e) => {
          if (!e.trim()) return null;
          let a = Number(e.replace(/\./g, '').replace(',', '.'));
          return Number.isFinite(a) && a >= 0 ? a : null;
        };
      function el() {
        return {
          ahorro: en(eo('pl_ahorro') ?? ''),
          interes: en(eo('pl_interes') ?? ''),
          ingresosNetos: en(eo('pl_ingresos') ?? ''),
          perfil: (0, R.Up)()?.perfil ?? null,
        };
      }
      function eo(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function et(e) {
        let [a, s] = (0, o.useState)(null === e.value ? '' : String(e.value));
        return (
          (0, o.useEffect)(() => s(null === e.value ? '' : String(e.value)), [e.value]),
          (0, r.jsxs)('div', {
            className: 'field',
            children: [
              (0, r.jsx)('label', { htmlFor: e.id, children: e.label }),
              (0, r.jsxs)('div', {
                className: 'affix',
                children: [
                  (0, r.jsx)('input', {
                    id: e.id,
                    className: 'input',
                    inputMode: 'decimal',
                    value: a,
                    onChange: (a) => {
                      (s(a.target.value), e.onChange(en(a.target.value)));
                    },
                  }),
                  e.suf && (0, r.jsx)('span', { className: 'suf', children: e.suf }),
                ],
              }),
              e.hint && (0, r.jsx)('span', { className: 'hint', children: e.hint }),
            ],
          })
        );
      }
      function ec({ icon: e, title: a, tone: s, children: i }) {
        return (0, r.jsxs)('div', {
          className: 'sec-title',
          children: [
            (0, r.jsxs)('h2', {
              children: [
                (0, r.jsx)('span', {
                  className: `icon-box ${s ?? ''}`,
                  children: (0, r.jsx)(h.I, { name: e, size: 20 }),
                }),
                a,
              ],
            }),
            i,
          ],
        });
      }
      let ed = {
          rojo: { t: 'Cuidado', icon: 'stop', cls: 'v-rojo' },
          ambar: { t: 'Negocia', icon: 'alert', cls: 'v-ambar' },
          verde: { t: 'Buena base', icon: 'shield', cls: 'v-verde' },
        },
        ep = [
          'Leyendo el anuncio',
          'Calculando ITP y gastos',
          `Revisando ${u.PP} posibles alertas`,
          'Calculando cu\xe1nto ofrecer',
        ],
        eu = [
          ['veredicto', 'Veredicto'],
          ['valor', 'Lo que vale'],
          ['oferta', 'Cu\xe1nto ofrecer'],
          ['coste', 'Coste real'],
          ['alertas', 'Alertas'],
          ['preguntas', 'Preguntas'],
          ['visita', 'Checklist de visita'],
          ['mensaje', 'Mensaje de oferta'],
          ['arras', 'Antes de firmar arras'],
        ],
        em = (() => {
          let e = (0, p.U)(n);
          return (0, u.D0)(
            { ...e, precio: e.precio ?? 289e3 },
            { ahorro: null, tipoInteres: 0.03, zonaM2: null },
          );
        })();
      function eh() {
        let [e, a] = (0, o.useState)(''),
          [s, n] = (0, o.useState)(null),
          [t, v] = (0, o.useState)(''),
          [N, y] = (0, o.useState)(null),
          [k, w] = (0, o.useState)({}),
          [C, S] = (0, o.useState)(!1),
          [M, T] = (0, o.useState)(!1),
          [P, F] = (0, o.useState)(null),
          [$, A] = (0, o.useState)(!1),
          [R, D] = (0, o.useState)(!1),
          [K, J] = (0, o.useState)(!1),
          [Z, en] = (0, o.useState)(0),
          [eo, eh] = (0, o.useState)(!1),
          [ej, ef] = (0, o.useState)(null),
          [eb, eg] = (0, o.useState)('texto'),
          [ev, eN] = (0, o.useState)([]),
          [ey, ek] = (0, o.useState)(!1),
          [ez, eI] = (0, o.useState)(!1),
          ew = (0, o.useRef)(!1);
        function eC(e, a, s = [], r = !1, i = !1) {
          window.PISITO_SET_ANALYSIS_SOURCE?.(a);
          let { ahorro: l, interes: o, ingresosNetos: t, perfil: c } = el();
          (eg(a),
            eN(s),
            ek(r),
            eI(i),
            S(!0),
            en(1),
            setTimeout(() => en(2), 400),
            setTimeout(() => en(3), 800),
            D(!1),
            v(''),
            window.history.replaceState(null, '', '/analizar'),
            setTimeout(() => {
              let a = (0, W.t6)(e),
                s = (0, p.U)(ex),
                r = e.precio === s.precio && e.m2 === s.m2,
                i = !a && !r,
                d = !i || (0, f.IX)();
              (i && d && (0, f.cu)(),
                T(!1),
                J(!1),
                F(a?.id ?? null),
                (ew.current = !1),
                n({
                  piso: e,
                  comprador: a?.comprador
                    ? { ...a.comprador, perfil: a.comprador.perfil ?? c }
                    : {
                        ahorro: l,
                        tipoInteres: null !== o ? o / 100 : 0.03,
                        zonaM2: null,
                        ingresosNetos: t,
                        perfil: c,
                      },
                }),
                S(!1),
                requestAnimationFrame(() =>
                  document
                    .getElementById(e.precio ? 'informe' : 'datos')
                    ?.scrollIntoView({ behavior: 'smooth' }),
                ));
            }, 1200));
        }
        ((0, o.useEffect)(() => {
          let e = new URLSearchParams(window.location.search).get('d'),
            a = e ? (0, W.KK)(e, ei) : null;
          if (a) {
            let s = (0, W.t6)(a.piso),
              r = el(),
              i = s
                ? {
                    ahorro: s.comprador.ahorro,
                    ingresosNetos: s.comprador.ingresosNetos ?? null,
                    perfil: s.comprador.perfil ?? r.perfil,
                  }
                : { ahorro: r.ahorro, ingresosNetos: r.ingresosNetos, perfil: r.perfil };
            (n({ piso: a.piso, comprador: { ...a.comprador, ...i } }), F(s?.id ?? null));
            let l = (0, B.ZX)() === `/analizar?d=${e}` && 'gratis' !== (0, f.A7)();
            (l && (0, B.tR)(), D(!l), (ew.current = !!s || l));
          } else if (e)
            v(
              'No hemos podido abrir ese informe: el enlace est\xe1 incompleto. Pega el anuncio de nuevo.',
            );
          else {
            let e = new URLSearchParams(window.location.search),
              a =
                [e.get('url'), e.get('text'), e.get('title')].find(
                  (e) => e && /https?:\/\//i.test(e),
                ) ?? e.get('url'),
              s = a?.match(/https?:\/\/\S+/i)?.[0] ?? a;
            s && ef(s.slice(0, 2048));
          }
        }, []),
          (0, o.useEffect)(() => {
            if (!s?.piso.precio || M || !ew.current) return;
            let e = setTimeout(() => {
              let e = (0, W.sZ)(s, P);
              e && window.PISITO_ATTACH_PENDING_LISTING?.(e);
              (A(!e), e && F(e));
            }, 400);
            return () => clearTimeout(e);
          }, [s, M, P]));
        let eS = (e, a) => n((s) => (s ? { ...s, piso: { ...s.piso, [e]: a } } : s)),
          eM = (e, a) => n((s) => (s ? { ...s, comprador: { ...s.comprador, [e]: a } } : s)),
          eT = (0, o.useMemo)(
            () => (s ? (0, W.zF)(s.piso, (0, W.p0)(), (0, W.XD)(s.piso)) : []),
            [s],
          ),
          eP = (0, o.useMemo)(
            () =>
              s?.piso.precio
                ? (0, u.D0)({ ...s.piso, precio: s.piso.precio }, s.comprador, {
                    visita: k,
                    comparables: eT,
                  })
                : null,
            [s, k, eT],
          );
        ((0, o.useEffect)(() => {
          if (!eP || !s) return;
          let e = String(s.piso.precio) + (s.piso.m2 ?? '');
          ((0, ee.Z)('analisis', e), M && (0, ee.Z)('muro', e));
        }, [eP, M, s]),
          (0, o.useEffect)(() => {
            M && s?.piso.precio && (0, B.ru)((0, W.dj)(s));
          }, [M, s]));
        let eF = (0, o.useRef)(!1);
        async function e$(e, a) {
          try {
            (await navigator.clipboard.writeText(a), y(e), setTimeout(() => y(null), 2e3));
          } catch {}
        }
        function eL() {
          (ef(null),
            n(null),
            a(''),
            eN([]),
            ek(!1),
            eI(!1),
            T(!1),
            J(!1),
            F(null),
            D(!1),
            (ew.current = !1),
            window.history.replaceState(null, '', '/analizar'),
            window.scrollTo({ top: 0, behavior: 'smooth' }));
        }
        (0, o.useEffect)(() => {
          if (eF.current || !eP) return;
          let e = window.location.hash.slice(1);
          e &&
            ((eF.current = !0),
            requestAnimationFrame(() =>
              document.getElementById(e)?.scrollIntoView({ block: 'start' }),
            ));
        }, [eP]);
        let eA = s?.piso,
          eE = s?.comprador,
          eq = eP ? ed[eP.veredicto] : null;
        (0, o.useEffect)(() => {
          w(P ? ((0, W.p0)().find((e) => e.id === P)?.visita ?? {}) : {});
        }, [P]);
        let eR = eP
            ? {
                rojo: eP.alertas.filter((e) => 'rojo' === e.nivel).length,
                ambar: eP.alertas.filter((e) => 'ambar' === e.nivel).length,
                info: eP.alertas.filter((e) => 'info' === e.nivel).length,
              }
            : null,
          eD = eP
            ? (() => {
                let e = 0.97 * eP.oferta.inicial,
                  a = 1.005 * eP.precio;
                return { pct: (s) => Math.max(0, Math.min(100, ((s - e) / (a - e)) * 100)) };
              })()
            : null,
          eO = (e, a, i = !0) => {
            let n = 0.97 * e.oferta.inicial,
              l = 1.005 * e.precio,
              o = (e) => Math.max(0, Math.min(100, ((e - n) / (l - n)) * 100)),
              t = {
                rojo: e.alertas.filter((e) => 'rojo' === e.nivel).length,
                ambar: e.alertas.filter((e) => 'ambar' === e.nivel).length,
              };
            return (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsxs)('div', {
                  className: 'kpis kpis-4',
                  style: { margin: 0 },
                  children: [
                    (0, r.jsxs)('div', {
                      className: 'kpi',
                      children: [
                        (0, r.jsx)('b', { children: (0, m.Fb)(e.costeReal) }),
                        (0, r.jsxs)('span', {
                          children: ['Coste real', e.agencia ? ' con agencia' : ''],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'kpi',
                      children: [
                        (0, r.jsx)('b', { children: (0, m.Fb)(e.ahorroNecesario) }),
                        (0, r.jsxs)('span', {
                          children: [
                            'Ahorro necesario',
                            null !== e.faltaAhorro &&
                              (0, r.jsx)('span', {
                                className: e.faltaAhorro > 0 ? 'note-ko' : 'note-ok',
                                style: { display: 'block' },
                                children:
                                  e.faltaAhorro > 0
                                    ? `Te faltan ${(0, m.Fb)(e.faltaAhorro)}`
                                    : 'Te llega ✓',
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'kpi',
                      children: [
                        (0, r.jsxs)('b', { children: [(0, m.Fb)(e.cuota), '/mes'] }),
                        (0, r.jsxs)('span', {
                          children: [
                            'Cuota (80%, 30 a\xf1os)',
                            null !== e.esfuerzo &&
                              (0, r.jsxs)('span', {
                                className:
                                  e.esfuerzo > 0.35 ? 'note-ko' : e.esfuerzo > 0.3 ? '' : 'note-ok',
                                style: { display: 'block' },
                                children: [Math.round(100 * e.esfuerzo), '% de tus ingresos'],
                              }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'kpi',
                      children: [
                        (0, r.jsxs)('b', { children: [e.alertas.length, ' alertas'] }),
                        (0, r.jsxs)('span', {
                          children: [t.rojo ? `${t.rojo} graves \xb7 ` : '', t.ambar, ' a revisar'],
                        }),
                      ],
                    }),
                  ],
                }),
                i &&
                  (0, r.jsx)(E, {
                    id: a ? 'valor' : void 0,
                    referencia: e.referencia,
                    precioM2: e.precioM2,
                    municipio: s?.piso.municipio ?? null,
                  }),
                (0, r.jsxs)('section', {
                  id: a ? 'oferta' : void 0,
                  className: 'card',
                  style: { scrollMarginTop: 96 },
                  children: [
                    (0, r.jsx)(ec, { icon: 'target', title: 'Cu\xe1nto ofrecer' }),
                    (0, r.jsxs)('div', {
                      className: 'scale',
                      'aria-hidden': 'true',
                      children: [
                        (0, r.jsx)('div', { className: 'scale-track' }),
                        (0, r.jsx)('div', {
                          className: 'scale-range',
                          style: {
                            left: `${o(e.oferta.objetivoMin)}%`,
                            width: `${Math.max(2, o(e.oferta.objetivoMax) - o(e.oferta.objetivoMin))}%`,
                          },
                        }),
                        (0, r.jsx)('div', {
                          className: 'scale-dot',
                          style: { left: `${o(e.oferta.inicial)}%` },
                        }),
                        (0, r.jsx)('div', {
                          className: 'scale-dot',
                          style: { left: `${o(e.oferta.techo)}%` },
                        }),
                        (0, r.jsx)('div', {
                          className: 'scale-dot ask',
                          style: { left: `${o(e.precio)}%` },
                        }),
                        (0, r.jsx)('span', {
                          className: 'scale-lbl start',
                          style: { left: `${o(e.oferta.inicial)}%` },
                          children: 'Inicial',
                        }),
                        (0, r.jsx)('span', {
                          className: 'scale-lbl',
                          style: {
                            left: `${(o(e.oferta.objetivoMin) + o(e.oferta.objetivoMax)) / 2}%`,
                            color: 'var(--brand)',
                          },
                          children: 'Objetivo',
                        }),
                        (0, r.jsx)('span', {
                          className: 'scale-lbl end',
                          style: { left: `${o(e.precio)}%`, color: 'var(--red)' },
                          children: 'Piden',
                        }),
                      ],
                    }),
                    (0, r.jsxs)('div', {
                      className: 'offer-cards',
                      children: [
                        (0, r.jsxs)('div', {
                          className: 'offer-card',
                          children: [
                            (0, r.jsx)('div', { className: 'k', children: 'Inicial' }),
                            (0, r.jsx)('b', { children: (0, m.Fb)(e.oferta.inicial) }),
                            (0, r.jsx)('span', { children: 'Tu primera oferta, con argumentos.' }),
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'offer-card target',
                          children: [
                            (0, r.jsx)('div', { className: 'k', children: 'Objetivo' }),
                            (0, r.jsx)('b', {
                              children:
                                e.oferta.objetivoMin === e.oferta.objetivoMax
                                  ? (0, m.Fb)(e.oferta.objetivoMin)
                                  : `${Math.ceil(e.oferta.objetivoMin / 1e3)}–${Math.floor(e.oferta.objetivoMax / 1e3)}k €`,
                            }),
                            (0, r.jsx)('span', { children: 'Donde deber\xedas cerrar.' }),
                          ],
                        }),
                        (0, r.jsxs)('div', {
                          className: 'offer-card',
                          children: [
                            (0, r.jsx)('div', { className: 'k', children: 'Techo' }),
                            (0, r.jsx)('b', { children: (0, m.Fb)(e.oferta.techo) }),
                            (0, r.jsx)('span', { children: 'No pases de aqu\xed.' }),
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)('p', {
                      className: 'xsmall muted',
                      style: { margin: '14px 0 0' },
                      children: [
                        e.zona ? `Techo = valor de la zona (${(0, m.Fb)(e.zona.valor)}). ` : '',
                        'Margen medio de negociaci\xf3n: 10% (Alfa Inmobiliaria), ajustado por los defectos del piso (',
                        Math.round(1e3 * e.oferta.ajustes) / 10,
                        '%).',
                      ],
                    }),
                  ],
                }),
              ],
            });
          };
        return (0, r.jsxs)(r.Fragment, {
          children: [
            (0, r.jsx)(I.D, {}),
            !(s && !C) &&
              !eo &&
              !C &&
              (0, r.jsx)(x.W, {
                crumb: 'Analizar un piso',
                eyebrow: 'An\xe1lisis del piso',
                title: '\xbfEse piso merece la pena? \xbfCu\xe1nto ofreces?',
                lead: 'Copia el link del anuncio y p\xe9galo aqu\xed. Lo analizamos a fondo: coste real, alertas y cu\xe1nto ofrecer.',
                pasos: [
                  { label: 'Tu anuncio', estado: s ? 'done' : 'on' },
                  { label: 'Revisa los datos', estado: s ? (eP ? 'done' : 'on') : 'off' },
                  { label: 'Tu informe', estado: eP ? 'on' : 'off' },
                ],
              }),
            (0, r.jsxs)('div', {
              className: 'container app-layout',
              children: [
                (0, r.jsxs)('div', {
                  style: { minWidth: 0 },
                  children: [
                    (C || eo) &&
                      (0, r.jsxs)('div', {
                        id: 'progreso',
                        className: 'card card-shadow',
                        role: 'status',
                        'aria-live': 'polite',
                        style: { marginTop: 16, marginBottom: 16 },
                        children: [
                          (0, r.jsx)('ol', {
                            className: 'pasos-lectura',
                            children: ep.map((e, a) => {
                              let s = eo ? 0 : Z,
                                i = a < s ? 'done' : a === s ? 'on' : '';
                              return (0, r.jsxs)(
                                'li',
                                {
                                  className: i,
                                  children: [
                                    (0, r.jsx)('span', {
                                      className: 'paso-ic',
                                      'aria-hidden': 'true',
                                      children:
                                        'done' === i
                                          ? (0, r.jsx)(h.I, { name: 'check', size: 14 })
                                          : 'on' === i
                                            ? (0, r.jsx)('span', { className: 'spinner' })
                                            : null,
                                    }),
                                    e,
                                    'on' === i ? '…' : '',
                                  ],
                                },
                                e,
                              );
                            }),
                          }),
                          eo &&
                            (0, r.jsx)('p', {
                              className: 'xsmall muted',
                              style: { margin: '12px 0 0' },
                              children:
                                'Suele tardar entre 20 y 30 segundos. No cierres la p\xe1gina.',
                            }),
                        ],
                      }),
                    s && !C
                      ? (0, r.jsxs)('div', {
                          className: 'analizado-bar card no-print',
                          children: [
                            (0, r.jsxs)('span', {
                              children: [
                                (0, r.jsx)(h.I, { name: 'check', size: 18, stroke: 2.5 }),
                                ' ',
                                eA?.municipio ?? (R ? 'Informe compartido' : 'Anuncio le\xeddo'),
                              ],
                            }),
                            (0, r.jsxs)('button', {
                              type: 'button',
                              className: 'btn btn-sm btn-secondary',
                              onClick: eL,
                              children: [(0, r.jsx)(h.I, { name: 'plus', size: 16 }), ' Otro piso'],
                            }),
                          ],
                        })
                      : (0, r.jsx)(L, {
                          texto: e,
                          setTexto: a,
                          ocupado: C,
                          ejemplo: ex,
                          onTexto: (e, a, s) => eC({ ...(0, p.U)(e), foto: s ?? null }, a),
                          onPiso: (e, a, s) => eC(e, s?.origen ?? 'capturas', a, !0, !!s?.parcial),
                          urlInicial: ej,
                          onLeyendo: (e) => {
                            (eh(e), e && window.scrollTo({ top: 0, behavior: 'smooth' }));
                          },
                        }),
                    t &&
                      (0, r.jsx)('p', {
                        className: 'msg-err small',
                        role: 'alert',
                        style: { marginTop: 12, marginBottom: 0 },
                        children: t,
                      }),
                    !C &&
                      s &&
                      eA &&
                      eE &&
                      !M &&
                      (0, r.jsxs)('details', {
                        id: 'datos',
                        className: 'card no-print datos-plegable',
                        style: { marginTop: 12, scrollMarginTop: 96 },
                        open: !eA.precio || void 0,
                        children: [
                          (0, r.jsxs)('summary', {
                            children: [
                              (0, r.jsx)(h.I, { name: 'list', size: 18 }),
                              ' ',
                              (0, r.jsxs)('span', {
                                children: ['Revisa los datos le\xeddos', ey ? ' por IA' : ''],
                              }),
                              (0, r.jsx)(h.I, {
                                name: 'chevron',
                                size: 18,
                                className: 'datos-chev',
                              }),
                            ],
                          }),
                          (0, r.jsx)('p', {
                            className: 'muted small',
                            style: { marginTop: -8 },
                            children: ey
                              ? 'capturas' === eb
                                ? 'Le\xeddo de tus capturas con IA: revisa las cifras.'
                                : 'Le\xeddo del enlace con IA: revisa las cifras.'
                              : 'Corrige lo que no cuadre: el informe se actualiza al momento.',
                          }),
                          ey &&
                            ez &&
                            (0, r.jsxs)('p', {
                              className: 'entrada-aviso',
                              role: 'status',
                              style: { margin: '0 0 16px' },
                              children: [
                                (0, r.jsx)(h.I, { name: 'alert', size: 18 }),
                                ' ',
                                (0, r.jsx)('span', {
                                  children: 'Revisa los datos: le\xeddos de forma parcial.',
                                }),
                              ],
                            }),
                          ev.length > 0 &&
                            (0, r.jsxs)('div', {
                              className: 'ia-notas',
                              style: { margin: '0 0 16px' },
                              children: [
                                (0, r.jsxs)('span', {
                                  className: 'badge badge-brand no-dot',
                                  children: [
                                    (0, r.jsx)(h.I, { name: 'sparkles', size: 14 }),
                                    ' Detectado por IA',
                                  ],
                                }),
                                (0, r.jsx)('ul', {
                                  children: ev.map((e) => (0, r.jsx)('li', { children: e }, e)),
                                }),
                              ],
                            }),
                          (0, r.jsxs)('div', {
                            className: 'form-grid',
                            children: [
                              (0, r.jsx)(et, {
                                id: 'precio',
                                label: 'Precio',
                                suf: '€',
                                value: eA.precio,
                                onChange: (e) => eS('precio', e),
                              }),
                              (0, r.jsx)(et, {
                                id: 'm2',
                                label: 'Metros construidos',
                                suf: 'm\xb2',
                                value: eA.m2,
                                onChange: (e) => eS('m2', e),
                              }),
                              (0, r.jsxs)('div', {
                                className: 'field',
                                children: [
                                  (0, r.jsx)('label', {
                                    htmlFor: 'ccaa2',
                                    children: 'Comunidad aut\xf3noma',
                                  }),
                                  (0, r.jsxs)('select', {
                                    id: 'ccaa2',
                                    className: 'input',
                                    value: eA.ccaa ?? '',
                                    onChange: (e) => eS('ccaa', e.target.value || null),
                                    children: [
                                      (0, r.jsx)('option', { value: '', children: '— Elige —' }),
                                      d.VG.map((e) =>
                                        (0, r.jsx)(
                                          'option',
                                          { value: e.id, children: e.nombre },
                                          e.id,
                                        ),
                                      ),
                                    ],
                                  }),
                                  eA.municipio &&
                                    (0, r.jsxs)('span', {
                                      className: 'hint',
                                      children: ['Detectado: ', eA.municipio],
                                    }),
                                ],
                              }),
                              (0, r.jsx)(et, {
                                id: 'anio',
                                label: 'A\xf1o de construcci\xf3n',
                                value: eA.anio,
                                onChange: (e) => eS('anio', e),
                              }),
                              (0, r.jsx)(et, {
                                id: 'planta',
                                label: 'Planta',
                                hint: '0 si es un bajo.',
                                value: eA.planta,
                                onChange: (e) => eS('planta', e),
                              }),
                              (0, r.jsxs)('div', {
                                className: 'field',
                                children: [
                                  (0, r.jsx)('label', { htmlFor: 'asc', children: 'Ascensor' }),
                                  (0, r.jsxs)('select', {
                                    id: 'asc',
                                    className: 'input',
                                    value: null === eA.ascensor ? '' : eA.ascensor ? 'si' : 'no',
                                    onChange: (e) =>
                                      eS(
                                        'ascensor',
                                        '' === e.target.value ? null : 'si' === e.target.value,
                                      ),
                                    children: [
                                      (0, r.jsx)('option', { value: '', children: 'No lo dice' }),
                                      (0, r.jsx)('option', { value: 'si', children: 'S\xed' }),
                                      (0, r.jsx)('option', { value: 'no', children: 'No' }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, r.jsx)('hr', { className: 'divider' }),
                          (0, r.jsxs)('div', {
                            className: 'form-grid',
                            children: [
                              (0, r.jsx)(et, {
                                id: 'ahorro2',
                                label: 'Tus ahorros para comprar (opcional)',
                                suf: '€',
                                value: eE.ahorro,
                                onChange: (e) => eM('ahorro', e),
                                hint: 'Sin contar tu colch\xf3n de seguridad. Para decirte si te llega.',
                              }),
                              (0, r.jsx)(et, {
                                id: 'ingresos2',
                                label: 'Ingresos netos al mes (opcional)',
                                suf: '€',
                                value: eE.ingresosNetos ?? null,
                                onChange: (e) => eM('ingresosNetos', e),
                                hint: 'Para avisarte si la cuota pasa del 30%.',
                              }),
                              (0, r.jsx)(et, {
                                id: 'zona',
                                label: 'Precio medio de la zona (opcional)',
                                suf: '€/m\xb2',
                                value: eE.zonaM2,
                                onChange: (e) => eM('zonaM2', e),
                                hint: 'Lo encuentras en el informe de precios del barrio de Idealista o Fotocasa.',
                              }),
                            ],
                          }),
                          (0, r.jsx)('div', {
                            className: 'toggles',
                            children: [
                              ['honorariosAparte', 'Honorarios de agencia aparte'],
                              ['paraReformar', 'Necesita reforma'],
                              ['fotosIA', 'Fotos editadas o virtuales'],
                              ['ocupado', 'Ocupado o sin posesi\xf3n'],
                            ].map(([e, a]) =>
                              (0, r.jsxs)(
                                'label',
                                {
                                  className: 'check',
                                  children: [
                                    (0, r.jsx)('input', {
                                      type: 'checkbox',
                                      checked: eA[e],
                                      onChange: (a) => eS(e, a.target.checked),
                                    }),
                                    (0, r.jsx)('span', { children: a }),
                                  ],
                                },
                                e,
                              ),
                            ),
                          }),
                          !eA.precio &&
                            (0, r.jsx)('p', {
                              className: 'msg-err small',
                              role: 'alert',
                              children:
                                'No encontramos el precio: escr\xedbelo arriba y ver\xe1s el informe.',
                            }),
                        ],
                      }),
                    !C &&
                      eP &&
                      eA &&
                      eq &&
                      eD &&
                      eR &&
                      (0, r.jsxs)('div', {
                        id: 'informe',
                        className: 'report-stack',
                        'aria-live': 'polite',
                        style: { scrollMarginTop: 80 },
                        children: [
                          (0, r.jsxs)('section', {
                            id: 'oferta-top',
                            className: 'titular',
                            'aria-label': 'Tu oferta',
                            style: { scrollMarginTop: 96 },
                            children: [
                              (0, r.jsx)('div', { className: 'titular-k', children: 'Tu oferta' }),
                              (0, r.jsxs)('div', {
                                className: 'titular-cifra',
                                children: [
                                  'Ofrece ',
                                  (0, r.jsx)('span', {
                                    className: M ? 'cifra-oculta' : '',
                                    'aria-hidden': M || void 0,
                                    children: M ? '000.000 €' : (0, m.Fb)(eP.oferta.inicial),
                                  }),
                                ],
                              }),
                              (0, r.jsx)('p', {
                                className: 'titular-sub',
                                children: M
                                  ? 'Tu cifra exacta, con argumentos, en el informe completo.'
                                  : (0, r.jsxs)(r.Fragment, {
                                      children: [
                                        (0, r.jsxs)('b', {
                                          children: [
                                            (0, m.Fb)(eP.precio - eP.oferta.inicial),
                                            ' menos',
                                          ],
                                        }),
                                        ' de lo que piden.',
                                      ],
                                    }),
                              }),
                              !M && (0, r.jsx)(er.G, { inf: eP, oscuro: !0 }),
                              !M &&
                                eA.obraNueva &&
                                (0, r.jsxs)('p', {
                                  className: 'titular-extra',
                                  children: [
                                    (0, r.jsx)(h.I, { name: 'home', size: 18 }),
                                    ' Obra nueva',
                                    'plano' === eA.fase ? ' sobre plano' : '',
                                    ': el precio se mueve poco. Gana en extras (garaje, trastero, calidades) y exige las garant\xedas.',
                                  ],
                                }),
                              !M &&
                                !eA.obraNueva &&
                                eP.referencia &&
                                eP.referencia.pct > 0.03 &&
                                (0, r.jsxs)('p', {
                                  className: 'titular-extra',
                                  children: [
                                    (0, r.jsx)(h.I, { name: 'alert', size: 18 }),
                                    ' Pagar\xedas ',
                                    (0, m.Fb)(eP.referencia.diferencia),
                                    ' m\xe1s que',
                                    ' ',
                                    'tasacion' === eP.referencia.tipo
                                      ? `la media tasada de todo ${eP.referencia.municipio} (pon el barrio abajo para afinar)`
                                      : 'comparables' === eP.referencia.tipo
                                        ? `tus pisos guardados de ${eA.zona ?? 'la zona'}`
                                        : 'el precio de tu zona',
                                    '.',
                                  ],
                                }),
                            ],
                          }),
                          (0, r.jsxs)('section', {
                            id: 'veredicto',
                            className: `verdict ${eq.cls}`,
                            style: { scrollMarginTop: 96 },
                            children: [
                              (0, r.jsxs)('div', {
                                className: 'verdict-head',
                                children: [
                                  (0, r.jsx)('span', {
                                    className: 'verdict-icon',
                                    children: (0, r.jsx)(h.I, { name: eq.icon, size: 24 }),
                                  }),
                                  (0, r.jsxs)('div', {
                                    children: [
                                      (0, r.jsx)('div', {
                                        className: 'verdict-k',
                                        children: 'Veredicto',
                                      }),
                                      (0, r.jsx)('div', { className: 'verdict-t', children: eq.t }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, r.jsx)('p', { children: eP.resumen }),
                              (0, r.jsxs)('div', {
                                className: 'verdict-meta',
                                children: [
                                  (0, r.jsxs)('span', {
                                    children: [
                                      (0, r.jsx)('b', { children: (0, m.Fb)(eP.precio) }),
                                      eP.precioM2 ? ` \xb7 ${(0, m.Fb)(eP.precioM2)}/m\xb2` : '',
                                    ],
                                  }),
                                  eA.municipio && (0, r.jsx)('span', { children: eA.municipio }),
                                  eA.m2 && (0, r.jsxs)('span', { children: [eA.m2, ' m\xb2'] }),
                                  eA.anio &&
                                    (0, r.jsxs)('span', { children: ['A\xf1o ', eA.anio] }),
                                  null !== eA.planta &&
                                    (0, r.jsx)('span', {
                                      children: 0 === eA.planta ? 'Bajo' : `Planta ${eA.planta}`,
                                    }),
                                ],
                              }),
                            ],
                          }),
                          !M && (0, r.jsx)(G.m, { p: (0, Y.d)(eP, eA) }),
                          !M &&
                            eE &&
                            (0, r.jsx)(ea.J, {
                              piso: eA,
                              comprador: eE,
                              inf: eP,
                              nComparables: eT.length,
                              onPiso: eS,
                              onComprador: eM,
                            }),
                          !M &&
                            (0, r.jsx)(O, {
                              precio: eP.precio,
                              ccaa: eA.ccaa,
                              conAgencia: eA.honorariosAparte,
                            }),
                          (0, r.jsxs)('div', {
                            className: 'saved-bar no-print',
                            children: [
                              P
                                ? (0, r.jsxs)('span', {
                                    className: 'msg-ok',
                                    children: [
                                      (0, r.jsx)(h.I, { name: 'check', size: 18 }),
                                      ' Guardado en Mis pisos',
                                    ],
                                  })
                                : $
                                  ? (0, r.jsx)('span', {
                                      className: 'small',
                                      children:
                                        'Tu navegador no deja guardar. Usa \xabCompartir\xbb para no perderlo.',
                                    })
                                  : (0, r.jsx)('span', {
                                      children: R
                                        ? 'Informe compartido contigo.'
                                        : ew.current
                                          ? 'Guardando…'
                                          : 'Informe de ejemplo.',
                                    }),
                              (0, r.jsx)('div', {
                                className: 'btn-row',
                                children: (0, r.jsxs)('button', {
                                  type: 'button',
                                  className: 'btn btn-sm btn-primary',
                                  onClick: function () {
                                    if (!s) return;
                                    let e = (0, W.sZ)(s, P);
                                    e && window.PISITO_ATTACH_PENDING_LISTING?.(e);
                                    (A(!e), e && (F(e), (ew.current = !0)));
                                  },
                                  children: [
                                    (0, r.jsx)(h.I, { name: 'plus', size: 16 }),
                                    P ? ' Actualizar en Mis pisos' : ' Guardar en Mis pisos',
                                  ],
                                }),
                              }),
                            ],
                          }),
                          M
                            ? (0, r.jsxs)(r.Fragment, {
                                children: [
                                  (0, r.jsx)(G.m, { p: (0, Y.d)(eP, eA), avance: !0 }),
                                  (0, r.jsx)(E, {
                                    id: 'valor',
                                    referencia: eP.referencia,
                                    precioM2: eP.precioM2,
                                    municipio: eA.municipio ?? null,
                                  }),
                                  (0, r.jsxs)('div', {
                                    className: 'teaser',
                                    children: [
                                      (0, r.jsx)('div', {
                                        className: 'teaser-blur',
                                        'aria-hidden': 'true',
                                        inert: !0,
                                        children: eO(em, !1, !1),
                                      }),
                                      (0, r.jsxs)('div', {
                                        className: 'teaser-wall card card-shadow empty',
                                        children: [
                                          (0, r.jsx)('span', {
                                            className: 'icon-box',
                                            children: (0, r.jsx)(h.I, { name: 'lock', size: 28 }),
                                          }),
                                          (0, r.jsx)('h2', {
                                            children: 'Desbloquea cu\xe1nto ofrecer por este piso',
                                          }),
                                          (0, r.jsxs)('ul', {
                                            className: 'teaser-lista',
                                            children: [
                                              (0, r.jsxs)('li', {
                                                children: [
                                                  (0, r.jsx)(h.I, {
                                                    name: 'check',
                                                    size: 16,
                                                    stroke: 2.5,
                                                  }),
                                                  ' Tu oferta y el techo, con argumentos',
                                                ],
                                              }),
                                              (0, r.jsxs)('li', {
                                                children: [
                                                  (0, r.jsx)(h.I, {
                                                    name: 'check',
                                                    size: 16,
                                                    stroke: 2.5,
                                                  }),
                                                  ' Coste real con impuestos y gastos',
                                                ],
                                              }),
                                              (0, r.jsxs)('li', {
                                                children: [
                                                  (0, r.jsx)(h.I, {
                                                    name: 'check',
                                                    size: 16,
                                                    stroke: 2.5,
                                                  }),
                                                  ' ',
                                                  1 === eP.alertas.length
                                                    ? 'La alerta'
                                                    : `${eP.alertas.length} alertas`,
                                                  ' de este piso, en euros',
                                                ],
                                              }),
                                              (0, r.jsxs)('li', {
                                                children: [
                                                  (0, r.jsx)(h.I, {
                                                    name: 'check',
                                                    size: 16,
                                                    stroke: 2.5,
                                                  }),
                                                  ' Mensaje de oferta y cl\xe1usulas de arras',
                                                ],
                                              }),
                                            ],
                                          }),
                                          g.oW.activo &&
                                            (0, r.jsxs)('p', {
                                              className: 'teaser-bienvenida',
                                              children: [
                                                (0, r.jsxs)('b', {
                                                  children: ['−', g.oW.pct, ' % de bienvenida'],
                                                }),
                                                ' en tu primer pago',
                                              ],
                                            }),
                                          (0, r.jsx)('div', {
                                            className: 'btn-row',
                                            children: (0, r.jsxs)(b.CheckoutLink, {
                                              plan: 'mensual',
                                              origen: 'teaser-informe',
                                              className: 'btn btn-lg btn-primary teaser-cta',
                                              children: [
                                                'Ver mi oferta \xb7 ',
                                                g.no,
                                                ' ',
                                                g.oW.activo &&
                                                  (0, r.jsxs)('s', {
                                                    children: [f.sd.mensual.eur, ' €'],
                                                  }),
                                                ' ',
                                                (0, r.jsx)(h.I, {
                                                  name: 'arrow',
                                                  size: 18,
                                                  className: 'icon-move',
                                                }),
                                              ],
                                            }),
                                          }),
                                          (0, r.jsxs)('p', {
                                            className: 'teaser-alt',
                                            children: [
                                              'El primer mes; despu\xe9s ',
                                              f.sd.mensual.eur,
                                              ' € al mes \xb7 o ',
                                              (0, r.jsxs)(b.CheckoutLink, {
                                                plan: 'pase',
                                                origen: 'teaser-informe-pase',
                                                className: 'linklike',
                                                children: [
                                                  f.sd.pase.dias,
                                                  ' d\xedas por ',
                                                  (0, g.zv)((0, g.vR)(f.sd.pase.eur)),
                                                ],
                                              }),
                                              ' (ahorras ',
                                              (0, g.zv)(
                                                (0, g.vR)(f.sd.mensual.eur) +
                                                  2 * f.sd.mensual.eur -
                                                  (0, g.vR)(f.sd.pase.eur),
                                              ),
                                              ' frente al mensual)',
                                            ],
                                          }),
                                          (0, r.jsxs)('p', {
                                            className: 'teaser-garantia',
                                            children: [
                                              (0, r.jsx)(h.I, { name: 'shield', size: 14 }),
                                              ' ',
                                              g.vx.dias,
                                              ' d\xedas de devoluci\xf3n, sin preguntas \xb7 Cancela con un clic',
                                            ],
                                          }),
                                        ],
                                      }),
                                      K &&
                                        (0, r.jsx)(z, {
                                          motivo: 'segundo-analisis',
                                          onClose: () => J(!1),
                                        }),
                                    ],
                                  }),
                                ],
                              })
                            : (0, r.jsxs)(r.Fragment, {
                                children: [
                                  eO(eP, !0),
                                  (0, r.jsxs)('section', {
                                    id: 'coste',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'calc',
                                        title: 'Coste real de la compra',
                                      }),
                                      (0, r.jsx)('table', {
                                        className: 'table',
                                        children: (0, r.jsxs)('tbody', {
                                          children: [
                                            (0, r.jsxs)('tr', {
                                              children: [
                                                (0, r.jsx)('td', { children: 'Precio' }),
                                                (0, r.jsx)('td', {
                                                  children: (0, m.Fb)(eP.precio),
                                                }),
                                              ],
                                            }),
                                            eP.fiscal
                                              ? (0, r.jsxs)(r.Fragment, {
                                                  children: [
                                                    (0, r.jsxs)('tr', {
                                                      children: [
                                                        (0, r.jsxs)('td', {
                                                          children: [
                                                            (0, r.jsx)(i.Termino, {
                                                              id: 'iva',
                                                              children: eP.fiscal.nombreIva,
                                                            }),
                                                            ' (',
                                                            Math.round(100 * eP.fiscal.tipoIva),
                                                            '%, obra nueva)',
                                                          ],
                                                        }),
                                                        (0, r.jsx)('td', {
                                                          children: (0, m.Fb)(eP.fiscal.iva),
                                                        }),
                                                      ],
                                                    }),
                                                    (0, r.jsxs)('tr', {
                                                      children: [
                                                        (0, r.jsxs)('td', {
                                                          children: [
                                                            (0, r.jsx)(i.Termino, {
                                                              id: 'ajd',
                                                              children: 'AJD',
                                                            }),
                                                            ' (',
                                                            (
                                                              100 * eP.fiscal.tipoAjd
                                                            ).toLocaleString('es-ES'),
                                                            '%',
                                                            eP.fiscal.confirmado
                                                              ? ''
                                                              : ', estimado',
                                                            ')',
                                                          ],
                                                        }),
                                                        (0, r.jsx)('td', {
                                                          children: (0, m.Fb)(eP.fiscal.ajd),
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                })
                                              : (0, r.jsxs)('tr', {
                                                  children: [
                                                    (0, r.jsxs)('td', {
                                                      children: [
                                                        (0, r.jsx)(i.Termino, { id: 'itp' }),
                                                        ' (',
                                                        (
                                                          Math.round(1e3 * eP.tipoItp) / 10
                                                        ).toLocaleString('es-ES'),
                                                        '%',
                                                        eA.ccaa
                                                          ? eP.itpAplicado.reduccion
                                                            ? ', reducido'
                                                            : ''
                                                          : ', elige comunidad',
                                                        ')',
                                                      ],
                                                    }),
                                                    (0, r.jsx)('td', {
                                                      children: (0, m.Fb)(eP.itp),
                                                    }),
                                                  ],
                                                }),
                                            (0, r.jsxs)('tr', {
                                              children: [
                                                (0, r.jsx)('td', {
                                                  children:
                                                    'Notar\xeda, registro, gestor\xeda y tasaci\xf3n',
                                                }),
                                                (0, r.jsx)('td', {
                                                  children: (0, m.Fb)(eP.gastos),
                                                }),
                                              ],
                                            }),
                                            eP.agencia > 0 &&
                                              (0, r.jsxs)('tr', {
                                                children: [
                                                  (0, r.jsx)('td', {
                                                    children: 'Agencia (3% + IVA)',
                                                  }),
                                                  (0, r.jsx)('td', {
                                                    children: (0, m.Fb)(eP.agencia),
                                                  }),
                                                ],
                                              }),
                                            (0, r.jsxs)('tr', {
                                              className: 'total',
                                              children: [
                                                (0, r.jsx)('td', { children: 'Coste real' }),
                                                (0, r.jsx)('td', {
                                                  children: (0, m.Fb)(eP.costeReal),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                      (0, r.jsx)(q.K, {
                                        itp: eP.itpAplicado,
                                        conPerfil: !!eE?.perfil,
                                      }),
                                      !eE?.perfil &&
                                        eA.ccaa &&
                                        !eP.itpAplicado.pendiente &&
                                        (0, r.jsxs)('p', {
                                          className: 'itp-nota',
                                          children: [
                                            '\xbfMenos de 35 a\xf1os o familia numerosa? ',
                                            (0, r.jsx)(c(), {
                                              href: '/presupuesto',
                                              children: 'Ind\xedcalo en tu presupuesto',
                                            }),
                                            ' y vemos si te toca ITP reducido.',
                                          ],
                                        }),
                                      (0, r.jsxs)('div', {
                                        className: 'grid-2',
                                        style: { marginTop: 16, gap: 10 },
                                        children: [
                                          (0, r.jsxs)('div', {
                                            className: 'kpi',
                                            children: [
                                              (0, r.jsx)('b', { children: (0, m.Fb)(eP.hipoteca) }),
                                              (0, r.jsx)('span', {
                                                children: 'Hipoteca (80% del precio)',
                                              }),
                                            ],
                                          }),
                                          (0, r.jsxs)('div', {
                                            className: 'kpi',
                                            children: [
                                              (0, r.jsx)('b', {
                                                children: (0, m.Fb)(eP.ahorroNecesario),
                                              }),
                                              (0, r.jsx)('span', {
                                                children: 'Sale de tus ahorros',
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('section', {
                                    id: 'alertas',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'alert',
                                        tone: 'amber',
                                        title: 'Alertas',
                                        children: (0, r.jsxs)('div', {
                                          className: 'legend',
                                          children: [
                                            eR.rojo > 0 &&
                                              (0, r.jsxs)('span', {
                                                className: 'badge badge-red',
                                                children: [eR.rojo, ' graves'],
                                              }),
                                            eR.ambar > 0 &&
                                              (0, r.jsxs)('span', {
                                                className: 'badge badge-amber',
                                                children: [eR.ambar, ' a revisar'],
                                              }),
                                          ],
                                        }),
                                      }),
                                      (0, r.jsx)('ul', {
                                        className: 'alert-list',
                                        children: eP.alertas.map((e) =>
                                          (0, r.jsxs)(
                                            'li',
                                            {
                                              className: `alert ${'rojo' === e.nivel ? 'red' : 'info' === e.nivel ? 'info' : ''}`,
                                              children: [
                                                (0, r.jsx)('span', {
                                                  className: 'a-ic',
                                                  children: (0, r.jsx)(h.I, {
                                                    name:
                                                      'rojo' === e.nivel
                                                        ? 'stop'
                                                        : 'info' === e.nivel
                                                          ? 'info'
                                                          : 'alert',
                                                    size: 20,
                                                  }),
                                                }),
                                                (0, r.jsxs)('div', {
                                                  className: 'alert-head',
                                                  children: [
                                                    (0, r.jsx)('strong', { children: e.titulo }),
                                                    e.impacto &&
                                                      (0, r.jsx)('span', {
                                                        className: 'impact',
                                                        children: e.impacto,
                                                      }),
                                                  ],
                                                }),
                                                (0, r.jsx)('p', { children: e.detalle }),
                                              ],
                                            },
                                            e.id,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  eA.anio &&
                                    (0, r.jsx)(H, { anio: eA.anio, riesgos: (0, X.f)(eA.anio) }),
                                  (0, r.jsx)(Q, {
                                    nota: eA.nota ?? null,
                                    m2: eA.m2,
                                    precio: eP.precio,
                                    onNota: (e) => eS('nota', e),
                                  }),
                                  (0, r.jsx)(es.O, {
                                    piso: eA,
                                    onCatastro: (e) =>
                                      n((a) =>
                                        a
                                          ? {
                                              ...a,
                                              piso: {
                                                ...a.piso,
                                                catastro: e,
                                                anio: a.piso.anio ?? e.anio,
                                                zona:
                                                  a.piso.zona ??
                                                  (e.direccion?.split(/\s+\d/)[0]?.trim() || null),
                                              },
                                            }
                                          : a,
                                      ),
                                  }),
                                  (0, r.jsxs)('section', {
                                    id: 'preguntas',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'message',
                                        title: 'Qu\xe9 preguntar a la agencia',
                                        children: (0, r.jsxs)('button', {
                                          type: 'button',
                                          className: 'linklike no-print',
                                          onClick: () => e$('preguntas', eP.preguntas.join('\n')),
                                          children: [
                                            (0, r.jsx)(h.I, {
                                              name: 'preguntas' === N ? 'check' : 'copy',
                                              size: 16,
                                            }),
                                            ' ',
                                            'preguntas' === N ? 'Copiado' : 'Copiar',
                                          ],
                                        }),
                                      }),
                                      (0, r.jsx)('ol', {
                                        className: 'q-list',
                                        children: eP.preguntas.map((e) =>
                                          (0, r.jsx)('li', { children: e }, e),
                                        ),
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('section', {
                                    id: 'visita',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'clipboard',
                                        title: 'Checklist para la visita',
                                      }),
                                      (0, r.jsx)('p', {
                                        className: 'small muted',
                                        style: { margin: '0 0 12px' },
                                        children: P
                                          ? 'Marca cada punto como \xabBien\xbb u \xabOjo\xbb durante la visita. Lo que marques con \xabOjo\xbb ser\xe1 tu argumento para negociar.'
                                          : 'Toca \xab\xbfPor qu\xe9?\xbb en cada punto para saber qu\xe9 buscar y qu\xe9 hacer si sale mal.',
                                      }),
                                      (0, r.jsx)(_.x, {
                                        items: (0, V.BO)(eA),
                                        marcas: k,
                                        onMarca: P
                                          ? function (e, a) {
                                              if (!P) return;
                                              let s = { ...k };
                                              (a ? (s[e] = a) : delete s[e],
                                                w(s),
                                                (0, W.qz)(P, { visita: s }));
                                            }
                                          : void 0,
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('section', {
                                    id: 'mensaje',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'pen',
                                        title: 'Tu mensaje de oferta',
                                        children: (0, r.jsxs)('button', {
                                          type: 'button',
                                          className: 'linklike no-print',
                                          onClick: () => e$('msg', (0, u.Vj)(eP, eA)),
                                          children: [
                                            (0, r.jsx)(h.I, {
                                              name: 'msg' === N ? 'check' : 'copy',
                                              size: 16,
                                            }),
                                            ' ',
                                            'msg' === N ? 'Copiado' : 'Copiar',
                                          ],
                                        }),
                                      }),
                                      (0, r.jsx)('pre', {
                                        className: 'msg-box',
                                        children: (0, u.Vj)(eP, eA),
                                      }),
                                      (0, r.jsx)('p', {
                                        className: 'small muted',
                                        style: { margin: 0 },
                                        children:
                                          'Env\xedalo tras la visita, nunca antes. Si te contraofertan, ap\xfantalo en Mis pisos: te decimos cu\xe1nto subir, con qu\xe9 argumento y cu\xe1ndo plantarte.',
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('section', {
                                    id: 'arras',
                                    className: 'card',
                                    style: { scrollMarginTop: 96 },
                                    children: [
                                      (0, r.jsx)(ec, {
                                        icon: 'shield',
                                        title: 'Antes de firmar arras',
                                        children: (0, r.jsxs)('button', {
                                          type: 'button',
                                          className: 'linklike no-print',
                                          onClick: () =>
                                            e$(
                                              'arras',
                                              l.e
                                                .map(
                                                  (e) => `${e.t}:
${e.texto}`,
                                                )
                                                .join('\n\n'),
                                            ),
                                          children: [
                                            (0, r.jsx)(h.I, {
                                              name: 'arras' === N ? 'check' : 'copy',
                                              size: 16,
                                            }),
                                            ' ',
                                            'arras' === N ? 'Copiado' : 'Copiar todas',
                                          ],
                                        }),
                                      }),
                                      (0, r.jsxs)('p', {
                                        className: 'arras-senal',
                                        children: [
                                          'Se\xf1al habitual: ',
                                          (0, r.jsx)('b', { children: (0, m.Fb)(eP.precio * l.B) }),
                                          '. Pide estas cl\xe1usulas para no perderla.',
                                        ],
                                      }),
                                      l.e.map((e, a) =>
                                        (0, r.jsxs)(
                                          'details',
                                          {
                                            className: 'check-group',
                                            open: 0 === a,
                                            children: [
                                              (0, r.jsxs)('summary', {
                                                children: [
                                                  (0, r.jsxs)('span', {
                                                    className: 'arras-t',
                                                    children: [
                                                      (0, r.jsx)(h.I, { name: e.icon, size: 18 }),
                                                      ' ',
                                                      e.t,
                                                    ],
                                                  }),
                                                  (0, r.jsx)(h.I, { name: 'plus', size: 16 }),
                                                ],
                                              }),
                                              (0, r.jsx)('p', {
                                                className: 'small',
                                                children: e.por,
                                              }),
                                              (0, r.jsx)('pre', {
                                                className: 'msg-box',
                                                children: e.texto,
                                              }),
                                            ],
                                          },
                                          e.id,
                                        ),
                                      ),
                                      (0, r.jsx)('p', {
                                        className: 'small muted',
                                        style: { margin: 0 },
                                        children:
                                          'Textos modelo orientativos. Rellena los corchetes y revisa el contrato con un abogado antes de firmar.',
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('div', {
                                    className: 'actions-bar no-print',
                                    children: [
                                      s && (0, r.jsx)(U.CompartirPareja, { estado: s, inf: eP }),
                                      (0, r.jsxs)('button', {
                                        type: 'button',
                                        className: 'btn btn-secondary',
                                        onClick: () => window.print(),
                                        children: [
                                          (0, r.jsx)(h.I, { name: 'file', size: 18 }),
                                          ' Guardar PDF',
                                        ],
                                      }),
                                      (0, r.jsxs)('button', {
                                        type: 'button',
                                        className: 'btn btn-secondary',
                                        onClick: eL,
                                        children: [
                                          (0, r.jsx)(h.I, { name: 'plus', size: 18 }),
                                          ' Analizar otro piso',
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)('div', {
                                    className: 'card no-print',
                                    children: [
                                      (0, r.jsxs)('h3', {
                                        style: { display: 'flex', gap: 10, alignItems: 'center' },
                                        children: [
                                          (0, r.jsx)(h.I, { name: 'spark', size: 20 }),
                                          ' \xbfTe ha servido?',
                                        ],
                                      }),
                                      (0, r.jsx)('p', {
                                        className: 'muted',
                                        children:
                                          'Estamos preparando el modo visita con fotos revisadas por IA y alertas de bajada de precio. Te avisamos.',
                                      }),
                                      (0, r.jsx)(j.WaitlistForm, {
                                        origen: 'analisis',
                                        extra: {
                                          ccaa: eA.ccaa,
                                          precio: eP.precio,
                                          veredicto: eP.veredicto,
                                          alertas: eP.alertas.map((e) => e.id),
                                        },
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                          (0, r.jsxs)('p', {
                            className: 'disclaimer',
                            children: [
                              m.FB.nombre,
                              ' orienta, no certifica. Informe autom\xe1tico a partir del anuncio: puede tener errores de lectura y no sustituye una tasaci\xf3n, la nota simple ni la revisi\xf3n de un t\xe9cnico o abogado. Costes de reforma y gastos son rangos orientativos. Ver ',
                              (0, r.jsx)(c(), {
                                href: '/legal/aviso-legal',
                                children: 'aviso legal',
                              }),
                              '.',
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
                (0, r.jsxs)('aside', {
                  className: 'aside aside-sticky',
                  children: [
                    eP && !M
                      ? (0, r.jsxs)('div', {
                          className: 'card',
                          children: [
                            (0, r.jsxs)('h3', {
                              children: [
                                (0, r.jsx)(h.I, { name: 'list', size: 20 }),
                                ' Tu informe',
                              ],
                            }),
                            (0, r.jsx)('nav', {
                              'aria-label': 'Secciones del informe',
                              children: (0, r.jsx)('ul', {
                                style: { listStyle: 'none', padding: 0, gap: 2 },
                                children: eu.map(([e, a]) =>
                                  (0, r.jsx)(
                                    'li',
                                    {
                                      children: (0, r.jsx)('a', {
                                        href: `#${e}`,
                                        className: 'linklike',
                                        style: { color: 'var(--ink-2)', fontWeight: 550 },
                                        children: a,
                                      }),
                                    },
                                    e,
                                  ),
                                ),
                              }),
                            }),
                            s &&
                              (0, r.jsx)('div', {
                                style: { marginTop: 16, display: 'grid' },
                                children: (0, r.jsx)(U.CompartirPareja, { estado: s, inf: eP }),
                              }),
                          ],
                        })
                      : eP
                        ? null
                        : (0, r.jsxs)('div', {
                            className: 'card',
                            children: [
                              (0, r.jsxs)('h3', {
                                children: [
                                  (0, r.jsx)(h.I, { name: 'list', size: 20 }),
                                  ' C\xf3mo funciona',
                                ],
                              }),
                              (0, r.jsxs)('ol', {
                                children: [
                                  (0, r.jsx)('li', { children: 'Pega el enlace o sube capturas.' }),
                                  (0, r.jsx)('li', { children: 'Revisa los datos.' }),
                                  (0, r.jsx)('li', { children: 'Lee tu informe y tu oferta.' }),
                                ],
                              }),
                            ],
                          }),
                    (0, r.jsxs)('div', {
                      className: 'note-privacy',
                      children: [
                        (0, r.jsx)(h.I, { name: 'lock', size: 18 }),
                        (0, r.jsx)('span', {
                          children:
                            'Tus pisos se guardan en tu dispositivo y, con tu cuenta, en la nube. Las capturas las lee una IA (Anthropic) y no se guardan.',
                        }),
                      ],
                    }),
                    !eP &&
                      (0, r.jsxs)('div', {
                        className: 'card',
                        children: [
                          (0, r.jsxs)('h3', {
                            children: [
                              (0, r.jsx)(h.I, { name: 'calc', size: 20 }),
                              ' \xbfSabes tu presupuesto?',
                            ],
                          }),
                          (0, r.jsx)('p', {
                            className: 'small muted',
                            style: { marginBottom: 12 },
                            children: 'Calc\xfalalo antes y te diremos si cada piso te encaja.',
                          }),
                          (0, r.jsxs)(c(), {
                            href: '/presupuesto',
                            className: 'linklike',
                            children: [
                              'Calcular mi presupuesto ',
                              (0, r.jsx)(h.I, { name: 'arrow', size: 16 }),
                            ],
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
      let ex = n;
    },
    7771: (e, a, s) => {
      'use strict';
      s.d(a, { WaitlistForm: () => t });
      var r = s(5155),
        i = s(2115),
        n = s(2619),
        l = s.n(n),
        o = s(9977);
      function t({
        origen: e,
        cta: a = 'Av\xedsame',
        extra: s,
        compact: n,
        okMsg: t,
        nota: c,
        inputId: d,
      }) {
        let p = (0, i.useId)(),
          u = d ?? p,
          [m, h] = (0, i.useState)('idle'),
          [x, j] = (0, i.useState)('');
        async function f(a) {
          a.preventDefault();
          let r = new FormData(a.currentTarget);
          (h('enviando'), j(''));
          try {
            let a = Object.fromEntries(
                [...new URLSearchParams(window.location.search)].filter(([e]) =>
                  e.startsWith('utm_'),
                ),
              ),
              i = await fetch('/api/lista-espera', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: r.get('email'),
                  web: r.get('web'),
                  origen: e,
                  utm: a,
                  extra: s,
                }),
              }),
              n = await i.json().catch(() => ({}));
            if (!i.ok) throw Error(n.error ?? 'No hemos podido guardarte. Int\xe9ntalo de nuevo.');
            h('ok');
          } catch (e) {
            (h('error'), j(e instanceof Error ? e.message : 'Error inesperado'));
          }
        }
        return 'ok' === m
          ? (0, r.jsxs)('p', {
              className: 'msg-ok',
              role: 'status',
              children: [
                (0, r.jsx)(o.I, { name: 'check', size: 18 }),
                ' ',
                t ?? '\xa1Listo! Te escribiremos con las novedades.',
              ],
            })
          : (0, r.jsxs)('form', {
              onSubmit: f,
              children: [
                (0, r.jsxs)('div', {
                  className: 'inline-form',
                  children: [
                    (0, r.jsx)('label', { htmlFor: u, className: 'hp', children: 'Email' }),
                    (0, r.jsx)('input', {
                      id: u,
                      className: 'input',
                      type: 'email',
                      name: 'email',
                      required: !0,
                      autoComplete: 'email',
                      inputMode: 'email',
                      placeholder: 'tu@email.com',
                    }),
                    (0, r.jsx)('input', {
                      className: 'hp',
                      tabIndex: -1,
                      autoComplete: 'off',
                      name: 'web',
                      'aria-hidden': 'true',
                    }),
                    (0, r.jsx)('button', {
                      className: 'btn btn-primary',
                      'data-compact': n ? '' : void 0,
                      type: 'submit',
                      disabled: 'enviando' === m,
                      children: 'enviando' === m ? 'Guardando…' : a,
                    }),
                  ],
                }),
                'error' === m &&
                  (0, r.jsx)('p', {
                    className: 'msg-err small',
                    role: 'alert',
                    style: { marginTop: 8 },
                    children: x,
                  }),
                (0, r.jsx)('p', {
                  className: 'xsmall muted',
                  style: { marginTop: 8, marginBottom: 0 },
                  children:
                    c ??
                    (0, r.jsxs)(r.Fragment, {
                      children: [
                        'Sin spam. Baja con un clic. ',
                        (0, r.jsx)(l(), { href: '/legal/privacidad', children: 'Privacidad' }),
                        '.',
                      ],
                    }),
                }),
              ],
            });
      }
    },
  },
  (e) => {
    (e.O(0, [8033, 9977, 7582, 9463, 9339, 9708, 8441, 4197, 7358], () => e((e.s = 2481))),
      (_N_E = e.O()));
  },
]);
