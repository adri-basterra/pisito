'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2360],
  {
    63: (e, a, o) => {
      var s = o(7260);
      (o.o(s, 'useParams') &&
        o.d(a, {
          useParams: function () {
            return s.useParams;
          },
        }),
        o.o(s, 'usePathname') &&
          o.d(a, {
            usePathname: function () {
              return s.usePathname;
            },
          }),
        o.o(s, 'useRouter') &&
          o.d(a, {
            useRouter: function () {
              return s.useRouter;
            },
          }),
        o.o(s, 'useSearchParams') &&
          o.d(a, {
            useSearchParams: function () {
              return s.useSearchParams;
            },
          }));
    },
    193: (e, a, o) => {
      o.d(a, { q: () => r });
      let s = Math.round(100 * o(3417).W$),
        r = [
          {
            id: 'precio',
            icon: 'calc',
            t: `Busca hasta tu m\xe1ximo + ${s} %`,
            por: `Los pisos suelen cerrarse de media en torno a un ${s} % por debajo del precio pedido. Si filtras justo en tu m\xe1ximo, te pierdes los que podr\xedas conseguir negociando.`,
            como: [
              'Calcula tu precio m\xe1ximo en \xabMi presupuesto\xbb (si no lo has hecho ya).',
              `Pon como precio m\xe1ximo del filtro tu m\xe1ximo + ${s} %. Ejemplo: si puedes 200.000 €, filtra hasta 220.000 €.`,
              'Nunca subas el filtro \xabpor si acaso\xbb: luego te enamoras de pisos que no puedes pagar.',
            ],
          },
          {
            id: 'zona',
            icon: 'home',
            t: 'Dibuja tu zona en el mapa',
            por: 'El filtro por barrio corta por l\xedmites administrativos. Dibujando, entran las calles de al lado, que a veces son m\xe1s baratas por estar \xabfuera\xbb del barrio de moda.',
            como: [
              'Usa la opci\xf3n de dibujar en el mapa del portal y abarca 2 o 3 calles m\xe1s all\xe1 de tu zona ideal.',
              'Prepara una zona B: un barrio cercano, bien comunicado, donde el m\xb2 sea m\xe1s bajo.',
              'Comprueba lo que tasan los bancos en cada ciudad cuando analices un piso: sabr\xe1s qu\xe9 zona te da m\xe1s por tu dinero.',
            ],
          },
          {
            id: 'filtros',
            icon: 'list',
            t: 'Pocos filtros: solo lo innegociable',
            por: 'Cada filtro de m\xe1s esconde chollos: pisos con fotos malas o mal descritos que nadie mira.',
            como: [
              'Qu\xe9date con 2 o 3 filtros: dormitorios m\xednimos, ascensor si es a partir de un 2.\xba piso, y poco m\xe1s.',
              'No filtres por \xabbuen estado\xbb ni por terraza: lo valoras luego, con el informe.',
              'Si el portal lo permite, crea una segunda b\xfasqueda solo de anuncios de particulares: sin agencia de por medio, suele haber m\xe1s margen.',
            ],
          },
          {
            id: 'alertas',
            icon: 'zap',
            t: 'Alertas al momento en 2 o 3 portales',
            por: 'Los pisos buenos se reservan en d\xedas. Quien llama el primer d\xeda tiene ventaja.',
            como: [
              'Guarda la b\xfasqueda en Idealista, Fotocasa y, si buscas en Catalu\xf1a, Habitaclia, con aviso inmediato en la app del m\xf3vil (no resumen diario).',
              'A\xf1ade una alerta de bajadas de precio de tus pisos guardados: es la mejor se\xf1al para negociar.',
              'Mira tambi\xe9n los portales de pisos de bancos (los de las grandes inmobiliarias de las entidades): a veces tienen precios por debajo de la zona.',
            ],
          },
          {
            id: 'rutina',
            icon: 'clock',
            t: 'Rutina de 10 minutos al d\xeda',
            por: 'Buscar mucho rato cansa y no da m\xe1s. Lo que funciona es ser constante y r\xe1pido.',
            como: [
              'Cada ma\xf1ana: abre las alertas y descarta en 30 segundos lo que no encaja.',
              'Lo que te guste: p\xe9galo en \xabAnalizar\xbb. En un minuto sabes si est\xe1 en precio y qu\xe9 revisar.',
              'Si sale bien, llama ese mismo d\xeda. Si no, olv\xeddalo sin pena.',
            ],
          },
          {
            id: 'llamada',
            icon: 'phone',
            t: 'Llama con 5 preguntas',
            por: 'En 5 minutos de llamada sabes si merece una visita y cu\xe1nto margen hay.',
            como: [
              '\xbfCu\xe1nto tiempo lleva a la venta? \xbfHa bajado de precio?',
              '\xbfPor qu\xe9 venden? (herencia, traslado o prisa = margen para negociar)',
              '\xbfHa tenido ofertas? \xbfDe cu\xe1nto?',
              '\xbfHay derramas aprobadas o pendientes en la comunidad?',
              '\xbfSe entrega libre de inquilinos el d\xeda de la firma?',
              'Pres\xe9ntate bien: \xabTengo la financiaci\xf3n estudiada y puedo moverme r\xe1pido\xbb. Te tomar\xe1n en serio.',
            ],
          },
          {
            id: 'google',
            icon: 'search',
            t: 'B\xfasquedas que el portal no te ense\xf1a',
            por: 'Hay anuncios con palabras que delatan prisa o margen, pero el buscador del portal no las destaca. Google s\xed.',
            como: [
              'Copia estas b\xfasquedas en Google, cambiando la ciudad por la tuya.',
              'Rev\xedsalas una vez por semana: salen anuncios que se te escapan con los filtros.',
            ],
            busquedas: [
              'site:idealista.com "urge venta" {ciudad}',
              'site:idealista.com "herencia" {ciudad}',
              'site:fotocasa.es "negociable" {ciudad}',
              'site:idealista.com "para reformar" {ciudad}',
            ],
          },
        ];
    },
    258: (e, a, o) => {
      let s;
      o.d(a, { _G: () => c, D: () => l, HH: () => y });
      let r = 'pl_ruta',
        n = 'pl_pisos',
        i = 'pl_academia',
        t = 'pl_nube_t',
        l = 'pl-ruta',
        c = 'pl-academia',
        d = 'pl-pisos',
        u = !1,
        p = !1;
      function m(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function b(e, a) {
        try {
          null === a ? localStorage.removeItem(e) : localStorage.setItem(e, a);
        } catch {}
      }
      let v = (e) => {
        try {
          return JSON.parse(m(e) ?? 'null');
        } catch {
          return null;
        }
      };
      function g() {
        let e = v(r),
          a = v(n),
          o = v(i),
          s = !e && !o && !(Array.isArray(a) && a.length),
          l = Number(m(t)) || null;
        return { ruta: e, academia: o, pisos: Array.isArray(a) ? a : [], vacio: s, t: l };
      }
      async function h() {
        let e = g(),
          a = e.t ?? Date.now();
        (b(t, String(a)),
          await fetch('/api/datos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ruta: e.ruta, pisos: e.pisos, academia: e.academia, t: a }),
          }).catch(() => null));
      }
      function f() {
        u && !p && (b(t, String(Date.now())), clearTimeout(s), (s = setTimeout(h, 1200)));
      }
      async function y() {
        if (!u) {
          ((u = !0),
            window.addEventListener(d, f),
            window.addEventListener(l, f),
            window.addEventListener(c, f));
          try {
            var e, a;
            let o = await fetch('/api/datos', { cache: 'no-store' });
            if (!o.ok) return;
            let s = await o.json(),
              u = g(),
              m = !s.ruta && !s.academia && !(Array.isArray(s.pisos) && s.pisos.length),
              v =
                ((e = { t: u.t, vacio: u.vacio }),
                (a = { t: s.t, vacio: m }).vacio && e.vacio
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
            ('subir' === v && (await h()),
              'bajar' === v &&
                ((p = !0),
                b(r, s.ruta ? JSON.stringify(s.ruta) : null),
                b(n, JSON.stringify(Array.isArray(s.pisos) ? s.pisos : [])),
                b(i, s.academia ? JSON.stringify(s.academia) : null),
                b(t, String(s.t ?? Date.now())),
                window.dispatchEvent(new Event(d)),
                window.dispatchEvent(new Event(l)),
                window.dispatchEvent(new Event(c)),
                (p = !1)));
          } catch {}
        }
      }
    },
    2540: (e, a, o) => {
      o.d(a, { B: () => s, e: () => r });
      let s = 0.1,
        r = [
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
    3956: (e, a, o) => {
      o.d(a, { NB: () => c, no: () => l, oW: () => n, vR: () => i, vx: () => r, zv: () => t });
      var s = o(4225);
      let r = {
        confirmadas: !0,
        dias: 7,
        sello: `7 d\xedas de devoluci\xf3n \xb7 sin preguntas`,
        promesa: `Pru\xe9balo: si no te convence en 7 d\xedas, te devolvemos el dinero.`,
        mensual: `Si no te convence en 7 d\xedas, te devolvemos el 100 %. Despu\xe9s, cancela cuando quieras.`,
        pase: `Si no te convence en 7 d\xedas, te devolvemos el 100 %, sin preguntas.`,
        diasDevolucionPase: 7,
      };
      (s.sd.pase.eur, s.sd.mensual.eur);
      let n = {
          activo: !0,
          codigo: 'PISITO50',
          pct: 50,
          promoId: 'promo_1UZ7MG4DPXhA6vxWCQlcZV79',
        },
        i = (e) => (n.activo ? Math.round(e * (100 - n.pct)) / 100 : e),
        t = (e) =>
          `${e.toLocaleString('es-ES', { minimumFractionDigits: 2 * !Number.isInteger(e), maximumFractionDigits: 2 })} €`,
        l = t(i(s.sd.mensual.eur)),
        c = n.activo ? `Desbloquear \xb7 −${n.pct} %: desde ${l}` : `Desbloquear \xb7 desde ${l}`;
      (s.sd.mensual.nombre,
        s.sd.mensual.eur,
        s.sd.mensual.etiqueta,
        s.sd.pase.nombre,
        s.sd.pase.eur,
        s.sd.pase.dias,
        s.sd.pase.eur,
        s.sd.pase.eur,
        s.sd.pase.dias,
        s.sd.pase.porMes,
        s.Gm.eur,
        s.sd.mensual.eur);
    },
    4225: (e, a, o) => {
      o.d(a, {
        A7: () => c,
        B$: () => p,
        EP: () => d,
        Gm: () => l,
        IX: () => g,
        OF: () => u,
        cu: () => v,
        sd: () => s,
        zE: () => m,
      });
      let s = {
          mensual: { eur: 19, etiqueta: '19 €/mes', nombre: 'Mensual' },
          pase: {
            eur: 45,
            etiqueta: '45 € cada 90 d\xedas',
            nombre: 'Cada 90 d\xedas',
            dias: 90,
            porMes: 15,
          },
        },
        r = 'pl_plan',
        n = 'pl_analisis_usados';
      function i(e) {
        try {
          return localStorage.getItem(e);
        } catch {
          return null;
        }
      }
      function t(e, a) {
        try {
          localStorage.setItem(e, a);
        } catch {}
      }
      let l = {
        eur: 3 * s.mensual.eur - s.pase.eur,
        pct: Math.round((1 - s.pase.eur / (3 * s.mensual.eur)) * 100),
      };
      function c() {
        return 'mensual';
      }
      function d(e) {
        t(r, e);
      }
      function u() {
        try {
          localStorage.removeItem(r);
        } catch {}
      }
      let p = 'pl-acceso';
      async function m() {
        try {
          let e = await fetch('/api/acceso', { cache: 'no-store' });
          if (!e.ok) return null;
          let a = await e.json();
          return (
            a.entrado && (a.activo && a.plan ? d(a.plan) : u(), window.dispatchEvent(new Event(p))),
            a
          );
        } catch {
          return null;
        }
      }
      function b() {
        return Number(i(n) ?? '0') || 0;
      }
      function v() {
        t(n, String(b() + 1));
      }
      function g() {
        return !0;
      }
    },
    5690: (e, a, o) => {
      o.d(a, { D: () => p, y: () => u });
      var s = o(5155),
        r = o(2115),
        n = o(2619),
        i = o.n(n),
        t = o(63),
        l = o(9977),
        c = o(9463);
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
        let [e, a] = (0, r.useState)(null);
        return (
          (0, r.useEffect)(() => {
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
        let e = (0, t.usePathname)(),
          a = u();
        return (0, s.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, s.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((o) => {
              let r = [o.href, ...(o.tambien ?? [])].some((a) => e === a || e?.startsWith(`${a}/`));
              return (0, s.jsxs)(
                i(),
                {
                  href: o.href,
                  className: `app-nav-item${r ? ' on' : ''}`,
                  'aria-current': r ? 'page' : void 0,
                  children: [
                    (0, s.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, s.jsx)(l.I, { name: o.icon, size: 22 }),
                        '/mis-pisos' === o.href && a
                          ? (0, s.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${a} guardados`,
                              children: a,
                            })
                          : null,
                      ],
                    }),
                    (0, s.jsx)('span', { className: 'app-nav-l desk-only', children: o.label }),
                    (0, s.jsx)('span', { className: 'app-nav-l mob-only', children: o.corto }),
                  ],
                },
                o.href,
              );
            }),
          }),
        });
      }
    },
    6271: (e, a, o) => {
      o.d(a, { q: () => s, w: () => r });
      let s = [
          {
            icon: 'search',
            t: 'Filtros de Idealista que casi nadie usa',
            gancho:
              'Dibuja tu zona en el mapa y busca en Google: site:idealista.com "urge venta" + tu ciudad.',
            por: 'La mayor\xeda busca por zona y precio y ve lo mismo que todos. Con 3 ajustes ves primero los pisos con margen para negociar.',
            como: [
              'Dibuja tu zona en el mapa en lugar de elegir barrio: aparecen calles lim\xedtrofes m\xe1s baratas que el filtro de barrio deja fuera.',
              'Ordena o filtra por \xabbajadas de precio\xbb y guarda la b\xfasqueda con alerta inmediata: te enteras el mismo d\xeda que un vendedor cede.',
              'Busca en Google: site:idealista.com "urge venta" + tu ciudad (prueba tambi\xe9n "herencia" o "negociable"). Salen anuncios que el buscador del portal no te destaca.',
            ],
          },
          {
            icon: 'calendar',
            t: 'El calendario fiscal del vendedor',
            gancho:
              'En noviembre y diciembre muchos quieren firmar antes del 31 por Hacienda: m\xe1s margen para ti.',
            por: 'Hacienda le pone plazos al vendedor. Si sabes cu\xe1les le afectan, sabes cu\xe1ndo tiene prisa y est\xe1 dispuesto a bajar.',
            como: [
              'Noviembre y diciembre: muchos quieren firmar antes del 31 de diciembre para cuadrar su IRPF del a\xf1o y no pagar el IBI del a\xf1o siguiente, que se cobra a quien es due\xf1o el 1 de enero.',
              '\xbfYa se ha comprado otra casa? Para no tributar la ganancia por reinversi\xf3n suele tener 2 a\xf1os. Pregunta \xab\xbfya ten\xe9is otra vivienda?\xbb: si el plazo se acaba, su prisa es tu margen.',
              '\xbfYa no vive ah\xed? Si vende dentro de los 2 a\xf1os siguientes a mudarse, en general conserva las ventajas fiscales de vivienda habitual. Cuanto m\xe1s cerca del l\xedmite, m\xe1s negociable.',
              'Orientativo: cada caso fiscal es distinto. \xdasalo para preguntar y negociar, no como asesor\xeda fiscal.',
            ],
          },
          {
            icon: 'clock',
            t: 'Lleva tiempo publicado',
            por: 'Cuanto m\xe1s tiempo sin venderse, m\xe1s dispuesto est\xe1 el vendedor a escuchar una oferta.',
            como: [
              'Mira la fecha de publicaci\xf3n o \xabactualizado hace…\xbb.',
              'Pregunta siempre: \xab\xbfCu\xe1nto tiempo lleva a la venta?\xbb',
            ],
          },
          {
            icon: 'down',
            t: 'Ya ha bajado de precio',
            por: 'Una bajada dice que el precio de salida no funcion\xf3. Suele haber margen para otra.',
            como: [
              'Activa alertas de bajada en el portal para tus pisos guardados.',
              'Pregunta: \xab\xbfHa tenido ofertas? \xbfPor qu\xe9 han bajado?\xbb',
            ],
          },
          {
            icon: 'alert',
            t: 'Prisa por vender',
            por: 'Herencias, traslados, divorcios o \xaburge venta\xbb: el vendedor valora cerrar r\xe1pido m\xe1s que el \xfaltimo euro.',
            como: [
              'Busca palabras como \xaburge\xbb, \xabherencia\xbb, \xaboportunidad\xbb, \xabnegociable\xbb.',
              'Ofrece lo que valoran: rapidez y una hipoteca ya preaprobada.',
            ],
          },
          {
            icon: 'home',
            t: 'Fotos malas, piso bueno',
            por: 'Anuncios con fotos oscuras o sin amueblar reciben menos visitas y menos ofertas.',
            como: [
              'No descartes por la foto: mira metros, planta, orientaci\xf3n y edificio.',
              'Pide v\xeddeo o visita y comp\xe1ralo con el valor oficial de la zona.',
            ],
          },
          {
            icon: 'pen',
            t: '\xabPara reformar\xbb con n\xfameros',
            por: 'Muchos compradores huyen de la reforma. Si la cuentas bien, compras por debajo de la zona.',
            como: [
              'Calcula la reforma (orientativo: 500–900 €/m\xb2 si es integral) y s\xfamala al precio.',
              'Solo es oportunidad si precio + reforma queda por debajo del valor de la zona.',
            ],
          },
          {
            icon: 'scale',
            t: 'Precio por debajo del valor oficial',
            por: 'Si el €/m\xb2 pedido est\xe1 por debajo del valor tasado de la zona, el banco suele tasar bien y financiar m\xe1s.',
            como: [
              'Compara siempre el €/m\xb2 con el valor tasado oficial, no con otros anuncios.',
              'Pisito te lo calcula en cada informe.',
            ],
          },
        ],
        r = 2;
    },
    8743: (e, a, o) => {
      o.d(a, { hl: () => t, ig: () => l, ll: () => i });
      var s = o(258);
      let r = 'pl_academia';
      function n(e) {
        try {
          return JSON.parse(localStorage.getItem(e) ?? 'null');
        } catch {
          return null;
        }
      }
      function i() {
        let e = n('pl_ruta');
        return e && e.perfil ? e : null;
      }
      function t() {
        let e = n(r);
        return new Set(Array.isArray(e?.leidas) ? e.leidas : []);
      }
      function l(e, a = !0) {
        let o = t();
        a ? o.add(e) : o.delete(e);
        try {
          (localStorage.setItem(r, JSON.stringify({ leidas: [...o] })),
            window.dispatchEvent(new Event(s._G)));
        } catch {}
      }
    },
    9672: (e, a, o) => {
      o.d(a, { Ql: () => i, _D: () => t, m4: () => l });
      var s = o(193),
        r = o(6271),
        n = o(2540);
      let i = [
          {
            id: 'antes',
            t: 'Antes de buscar',
            icon: 'calc',
            lecciones: [
              {
                id: 'cuanto-puedes-pagar',
                t: 'Cu\xe1nto puedes pagar de verdad',
                min: 4,
                resumen:
                  'El precio que te puedes permitir no lo decide el banco: lo decides t\xfa con 3 n\xfameros.',
                clave: 'Busca por tu precio recomendado, no por el m\xe1ximo que te prestar\xedan.',
                bloques: [
                  {
                    h: 'Los 3 n\xfameros que mandan',
                    puntos: [
                      'Ahorro: el banco suele financiar el 80 % del precio (o de la tasaci\xf3n, si es menor). El 20 % y los gastos los pones t\xfa.',
                      'Gastos de compra: cuenta entre un 10 % y un 12 % del precio en impuestos y gastos, seg\xfan tu comunidad.',
                      'Cuota: lo prudente es que la hipoteca no pase del 30 % de tus ingresos netos. Los bancos suelen poner el l\xedmite en torno al 35 %.',
                    ],
                  },
                  {
                    h: 'Guarda un colch\xf3n',
                    texto:
                      'No metas todos tus ahorros en la compra. Deja entre 3 y 6 meses de gastos para imprevistos: una aver\xeda, una derrama o un mes sin ingresos.',
                  },
                  {
                    h: 'El error m\xe1s com\xfan',
                    texto:
                      'Buscar con el m\xe1ximo que te dice un simulador. Te enamoras de pisos al l\xedmite y cualquier imprevisto te ahoga. Busca con tu precio recomendado y deja el m\xe1ximo como techo para negociar.',
                  },
                ],
                accion: { t: 'Calcular mi presupuesto', href: '/presupuesto' },
              },
              {
                id: 'gastos-e-impuestos',
                t: 'Impuestos y gastos: lo que no sale en el anuncio',
                min: 4,
                resumen:
                  'Entre impuestos, notar\xeda y registro, comprar cuesta bastante m\xe1s que el precio del piso.',
                clave:
                  'El ITP es el gasto grande y depende de tu comunidad y de tu perfil: mira si te toca rebaja.',
                bloques: [
                  {
                    h: 'Piso de segunda mano',
                    puntos: [
                      'ITP (Impuesto de Transmisiones Patrimoniales): entre el 3 % y el 10 % seg\xfan la comunidad aut\xf3noma (algo m\xe1s en pisos muy caros). Es el gasto m\xe1s grande.',
                      'Notar\xeda de la compraventa y Registro de la Propiedad: unos cientos de euros cada uno, seg\xfan el precio.',
                      'Gestor\xeda, si la usas o la pide el banco.',
                    ],
                  },
                  {
                    h: 'Rebajas que casi nadie conoce',
                    texto:
                      'Varias comunidades rebajan el ITP a menores de 35, familias numerosas o personas con discapacidad, con requisitos de precio o de renta. La app lo calcula en tu presupuesto si marcas tu perfil.',
                  },
                  {
                    h: 'Si compras con hipoteca',
                    puntos: [
                      'Desde 2019, el banco paga la notar\xeda, el registro y la gestor\xeda de la escritura de la hipoteca (Ley 5/2019), y tambi\xe9n el impuesto de esa escritura, el AJD (Real Decreto-ley 17/2018).',
                      'T\xfa pagas la tasaci\xf3n del piso y las copias de la escritura que pidas.',
                    ],
                  },
                ],
                accion: { t: 'Ver mis gastos reales', href: '/presupuesto' },
              },
            ],
          },
          {
            id: 'buscar',
            t: 'Buscar como un pro',
            icon: 'search',
            lecciones: [
              {
                id: 'estrategia-de-busqueda',
                t: 'Tu estrategia de b\xfasqueda',
                min: 6,
                resumen:
                  '15 minutos para configurarla bien y 10 minutos al d\xeda para no perderte los buenos pisos.',
                clave: 'Pocos filtros, alertas al momento y llamar el mismo d\xeda.',
                bloques: s.q.map((e) => ({ h: e.t, texto: e.por, puntos: e.como })),
                accion: { t: 'Abrir la gu\xeda con mis b\xfasquedas', href: '/mi-compra/buscar' },
              },
              {
                id: 'senales-de-chollo',
                t: 'Se\xf1ales de chollo',
                min: 5,
                resumen:
                  'C\xf3mo reconocer a un vendedor con prisa o un piso infravalorado antes que el resto.',
                clave: 'Bajadas de precio, prisa por vender y fotos malas son tus mejores pistas.',
                bloques: r.q.map((e) => ({ h: e.t, texto: e.por, puntos: e.como })),
                accion: { t: 'Analizar un piso', href: '/analizar' },
              },
            ],
          },
          {
            id: 'visitar',
            t: 'Visitar sin que te la cuelen',
            icon: 'eye',
            lecciones: [
              {
                id: 'la-visita',
                t: 'La visita: qu\xe9 mirar en 20 minutos',
                min: 5,
                resumen:
                  'Las fotos ense\xf1an lo bonito. T\xfa vas a mirar lo que cuesta dinero arreglar.',
                clave:
                  'Abre el cuadro el\xe9ctrico, mira techos y esquinas, y pregunta por la comunidad.',
                bloques: [
                  {
                    h: 'Electricidad',
                    puntos: [
                      'Cuadro con diferencial y magnetot\xe9rmicos modernos.',
                      'Enchufes con toma de tierra en cocina y ba\xf1os.',
                      'Cables de tela o regletas por todas partes: instalaci\xf3n antigua, cuenta con renovarla.',
                    ],
                  },
                  {
                    h: 'Agua y humedades',
                    puntos: [
                      'Abre grifo y ducha a la vez: presi\xf3n y agua caliente estables.',
                      'Manchas, pintura reciente sospechosa u olor a humedad en techos, esquinas y bajo ventanas.',
                      'En bajos: salitre o pintura levantada en la parte baja de las paredes.',
                    ],
                  },
                  {
                    h: 'Estructura y ventanas',
                    puntos: [
                      'Grietas diagonales sobre puertas y ventanas (las finas de pintura no preocupan).',
                      'Puertas que rozan o suelos con pendiente.',
                      'Ventanas: doble cristal y cierre sin corrientes. Cambiarlas cuesta mucho.',
                    ],
                  },
                  {
                    h: 'Edificio y vecinos',
                    puntos: [
                      'Portal, escalera, fachada y tejado: es lo que pagar\xe1s en derramas.',
                      'Ascensor: \xbfexiste? \xbfpasa las inspecciones?',
                      'Vuelve otro d\xeda a otra hora: ruido, luz y vecinos cambian mucho.',
                    ],
                  },
                ],
                accion: { t: 'Ver el checklist de mis pisos', href: '/mis-pisos' },
              },
              {
                id: 'papeles',
                t: 'Los papeles que tienes que pedir',
                min: 4,
                resumen:
                  'Antes de dar una se\xf1al, comprueba qui\xe9n es el due\xf1o, qu\xe9 cargas tiene y qu\xe9 debe.',
                clave:
                  'Nunca firmes arras sin una nota simple de ese mismo d\xeda o de la v\xedspera.',
                bloques: [
                  {
                    h: 'Nota simple del Registro',
                    texto:
                      'Dice qui\xe9n es el titular y si hay hipotecas, embargos u otras cargas. Se pide en registradores.org por unos pocos euros y llega en horas.',
                  },
                  {
                    h: 'Catastro',
                    texto:
                      'Con la referencia catastral comprueba los metros y el uso. Si no coinciden con el anuncio, pregunta antes de seguir.',
                  },
                  {
                    h: 'Comunidad de vecinos',
                    puntos: [
                      'Certificado de estar al corriente de pago (deuda cero).',
                      'Acta de la \xfaltima junta: ah\xed salen derramas, obras y morosos.',
                      'Si el edificio tiene a\xf1os, la inspecci\xf3n t\xe9cnica (ITE o IEE) favorable.',
                    ],
                  },
                  {
                    h: 'Otros',
                    puntos: [
                      '\xdaltimo recibo del IBI pagado.',
                      'Certificado de eficiencia energ\xe9tica (obligatorio para vender).',
                      'C\xe9dula de habitabilidad o documento equivalente, seg\xfan la comunidad.',
                    ],
                  },
                ],
                accion: { t: 'Analizar un piso', href: '/analizar' },
              },
            ],
          },
          {
            id: 'cerrar',
            t: 'Negociar y firmar',
            icon: 'target',
            lecciones: [
              {
                id: 'negociar',
                t: 'Negociar sin miedo',
                min: 5,
                resumen:
                  'Casi todos los pisos se venden por debajo del precio pedido. La clave es pedir con argumentos.',
                clave: 'Primera oferta por escrito, con argumentos en euros y con plazo.',
                bloques: [
                  {
                    h: 'Antes de ofertar',
                    puntos: [
                      'Compara con lo que tasan los bancos en esa ciudad: es tu mejor argumento.',
                      'Suma lo que costar\xe1n los arreglos que viste en la visita.',
                      'Averigua por qu\xe9 venden y cu\xe1nto llevan a la venta.',
                    ],
                  },
                  {
                    h: 'La primera oferta',
                    puntos: [
                      'Por escrito (email o mensaje), con importe y fecha l\xedmite para responder.',
                      'Explica el porqu\xe9: valor de la zona, reformas necesarias, tiempo a la venta.',
                      'Ofrece lo que valora el vendedor: rapidez, financiaci\xf3n ya estudiada, flexibilidad de fechas.',
                    ],
                  },
                  {
                    h: 'Lo que nunca debes hacer',
                    puntos: [
                      'Decir tu precio m\xe1ximo, ni a la agencia: cobra del vendedor.',
                      'Subir sin un motivo nuevo. Cada subida, peque\xf1a y justificada.',
                      'Enamorarte en voz alta delante del vendedor.',
                    ],
                  },
                ],
                accion: { t: 'Ver la oferta de mis pisos', href: '/mis-pisos' },
              },
              {
                id: 'arras',
                t: 'Arras: firma sin perder tu se\xf1al',
                min: 5,
                resumen:
                  'Las arras reservan el piso con una se\xf1al (suele ser un 10 %). Bien hechas, te protegen.',
                clave:
                  'Arras penitenciales y cl\xe1usulas para recuperar la se\xf1al si falla la hipoteca o hay cargas.',
                bloques: [
                  {
                    h: 'Qu\xe9 tipo de arras',
                    texto:
                      'Las m\xe1s habituales son las penitenciales (art. 1454 del C\xf3digo Civil): si te echas atr\xe1s, pierdes la se\xf1al; si se echa atr\xe1s el vendedor, te devuelve el doble. Que el contrato lo diga expresamente.',
                  },
                  ...n.e.map((e) => ({ h: e.t, texto: e.por })),
                  {
                    h: 'Antes de firmar',
                    texto:
                      'Que un abogado revise el contrato. Cuesta poco comparado con perder una se\xf1al del 10 % del precio.',
                  },
                ],
                accion: { t: 'Ver las cl\xe1usulas en mis pisos', href: '/mis-pisos' },
              },
              {
                id: 'hipoteca',
                t: 'Tu hipoteca, sin letra peque\xf1a',
                min: 5,
                resumen: 'Compara ofertas por su coste total, no solo por el tipo de inter\xe9s.',
                clave:
                  'Compara la TAE con los productos vinculados incluidos y t\xf3mate los 10 d\xedas que te da la ley.',
                bloques: [
                  {
                    h: 'Fijo, variable o mixto',
                    puntos: [
                      'Fijo: pagas siempre lo mismo. Tranquilidad.',
                      'Variable: va con el Eur\xedbor. Puede subir o bajar.',
                      'Mixto: unos a\xf1os fijo y luego variable.',
                    ],
                  },
                  {
                    h: 'C\xf3mo comparar',
                    puntos: [
                      'Pide oferta a 2 o 3 bancos y compara la TAE, no solo el TIN.',
                      'Mira qu\xe9 productos te obligan a contratar (seguros, n\xf3mina, tarjetas) y cu\xe1nto cuestan al a\xf1o.',
                      'Pregunta por comisiones de amortizaci\xf3n anticipada.',
                    ],
                  },
                  {
                    h: 'Tus derechos (Ley 5/2019)',
                    puntos: [
                      'El banco te entrega la FEIN, la oferta vinculante, con todas las condiciones.',
                      'Tienes al menos 10 d\xedas naturales para estudiarla antes de firmar.',
                      'Antes de firmar vas al notario gratis para que te explique la hipoteca y resuelva dudas.',
                    ],
                  },
                  {
                    h: 'La tasaci\xf3n',
                    texto:
                      'El banco presta sobre el valor m\xe1s bajo entre el precio y la tasaci\xf3n. Si tasa por debajo, la diferencia sale de tu bolsillo: por eso conviene la cl\xe1usula de tasaci\xf3n en las arras.',
                  },
                ],
                accion: { t: 'Calcular mi cuota', href: '/presupuesto' },
              },
            ],
          },
        ],
        t = i.flatMap((e) => e.lecciones.map((a) => ({ ...a, modulo: e }))),
        l = new Set(['cuanto-puedes-pagar']);
    },
  },
]);
