(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2069],
  {
    63: (a, e, s) => {
      'use strict';
      var o = s(7260);
      (s.o(o, 'useParams') &&
        s.d(e, {
          useParams: function () {
            return o.useParams;
          },
        }),
        s.o(o, 'usePathname') &&
          s.d(e, {
            usePathname: function () {
              return o.usePathname;
            },
          }),
        s.o(o, 'useRouter') &&
          s.d(e, {
            useRouter: function () {
              return o.useRouter;
            },
          }),
        s.o(o, 'useSearchParams') &&
          s.d(e, {
            useSearchParams: function () {
              return o.useSearchParams;
            },
          }));
    },
    1295: (a, e, s) => {
      'use strict';
      s.d(e, { m: () => r });
      var o = s(5155),
        i = s(9977);
      function r({ piso: a, className: e = '' }) {
        return a.foto
          ? (0, o.jsx)('img', {
              src: a.foto,
              alt: '',
              className: `foto-piso ${e}`,
              loading: 'lazy',
              referrerPolicy: 'no-referrer',
              decoding: 'async',
            })
          : (0, o.jsx)('span', {
              className: `foto-piso vacia ${e}`,
              'aria-hidden': 'true',
              children: (0, o.jsx)(i.I, { name: 'home', size: 22 }),
            });
      }
    },
    2477: (a, e, s) => {
      'use strict';
      s.d(e, { d: () => d });
      var o = s(2229);
      let i = { precio: 35, edificio: 25, legal: 25, bolsillo: 15 },
        r = (a) => Math.max(0, Math.min(100, Math.round(a))),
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
        t = {
          ocupado: 70,
          nuda: 70,
          subasta: 70,
          embargo: 70,
          usufructo: 70,
          alquilado: 45,
          vpo: 15,
          ubicacion: 10,
        },
        l = new Set(['ocupado', 'nuda', 'subasta', 'embargo', 'usufructo']),
        c = { reforma: 25, instalaciones: 15, ventanas: 10, humedades: 10 };
      function d(a, e) {
        return (function (a, e = [], s = {}) {
          let o = new Set(a.alertas.map((a) => a.id)),
            d = (a) => Object.entries(a).reduce((a, [e, s]) => a + (o.has(e) ? s : 0), 0),
            u = a.referencia?.pct ?? null,
            p = a.referencia?.tipo === 'tasacion',
            m = p ? (a.fiscal ? 60 : 125) : 250,
            h = null === u ? null : r(75 - m * u),
            f = e.filter((a) => 'ambar' === a.nivel).length,
            b = a.arreglos.some((a) => 'reforma' === a.id && a.t.startsWith('Rehacer')),
            g = a.arreglos.reduce((a, e) => a + ('reforma' === e.id && b ? 45 : (c[e.id] ?? 0)), 0),
            v = r(100 - d(n) - g - Math.min(5 * f, 20)),
            j = r(100 - d(t)),
            x = null;
          (null !== a.esfuerzo &&
            (x = a.esfuerzo <= 0.3 ? 100 : r(100 - ((a.esfuerzo - 0.3) / 0.15) * 80)),
            null !== a.faltaAhorro && a.faltaAhorro > 0 && (x = r((x ?? 100) - 30)));
          let y = [
              {
                id: 'precio',
                nombre: 'Precio',
                nota: h,
                por:
                  null === u
                    ? 'Falta el valor de la zona'
                    : `${Math.round(100 * Math.abs(u))} % ${u > 0 ? 'sobre' : 'bajo'} ${p ? `la media de todo ${a.referencia?.municipio ?? 'el municipio'} (pon tu barrio para afinar)` : a.referencia?.tipo === 'comparables' ? 'tus pisos de la zona' : 'tu zona'}`,
              },
              {
                id: 'edificio',
                nombre: 'Estado y edificio',
                nota: v,
                por:
                  null === s.anio
                    ? 'A\xf1ade el a\xf1o del edificio para afinar'
                    : 'Reforma, antig\xfcedad, energ\xeda y ascensor',
              },
              {
                id: 'legal',
                nombre: 'Situaci\xf3n legal',
                nota: j,
                por: s.conNota
                  ? 'Comprobada con la nota simple'
                  : 'Sin comprobar: sube la nota simple',
              },
              {
                id: 'bolsillo',
                nombre: 'Tu bolsillo',
                nota: x,
                por:
                  null === x
                    ? 'A\xf1ade tus ingresos y ahorro'
                    : 'Cuota frente a ingresos y ahorro',
              },
            ],
            M = y.filter((a) => null !== a.nota),
            N = M.reduce((a, e) => a + i[e.id], 0),
            E = r(M.reduce((a, e) => a + e.nota * i[e.id], 0) / N);
          [...o].some((a) => l.has(a))
            ? (E = Math.min(E, 35))
            : 'rojo' === a.veredicto && (E = Math.min(E, 45));
          let $ = E >= 70 ? 'verde' : E >= 50 ? 'ambar' : 'rojo';
          return {
            global: E,
            etiqueta:
              'verde' === $ ? 'Buena opci\xf3n' : 'ambar' === $ ? 'Con matices' : 'Con riesgos',
            tono: $,
            partes: y,
            provisional: null === h,
          };
        })(a, (0, o.f)(e.anio), { anio: e.anio, conNota: !!e.nota });
      }
    },
    4609: (a, e, s) => {
      'use strict';
      s.d(e, { BO: () => i, g9: () => n, xS: () => o });
      let o = [
        'Electricidad',
        'Agua y humedades',
        'Estructura',
        'Ventanas, luz y ruido',
        'Edificio',
        'Papeles',
        'Barrio',
      ];
      function i(a, e = new Date().getFullYear()) {
        let s = a.anio ? e - a.anio : null,
          o = null !== s && s >= 40,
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
            o && {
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
            o && {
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
            o && {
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
        let t = new Set(['ventanas', 'luz', 'ruido', 'energia', 'noche', 'servicios']);
        return [...r, ...n.filter((a) => t.has(a.id))];
      }
      let r = [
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
    5193: (a, e, s) => {
      'use strict';
      s.d(e, { T: () => o });
      let o = {
        rojo: { t: 'Cuidado', badge: 'badge-red' },
        ambar: { t: 'Negocia', badge: 'badge-amber' },
        verde: { t: 'Buena base', badge: 'badge-green' },
      };
    },
    5690: (a, e, s) => {
      'use strict';
      s.d(e, { D: () => p, y: () => u });
      var o = s(5155),
        i = s(2115),
        r = s(2619),
        n = s.n(r),
        t = s(63),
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
        let [a, e] = (0, i.useState)(null);
        return (
          (0, i.useEffect)(() => {
            let a = () => e((0, c.p0)().length);
            return (
              a(),
              window.addEventListener(c.vl, a),
              window.addEventListener('storage', a),
              () => {
                (window.removeEventListener(c.vl, a), window.removeEventListener('storage', a));
              }
            );
          }, []),
          a
        );
      }
      function p() {
        let a = (0, t.usePathname)(),
          e = u();
        return (0, o.jsx)('nav', {
          className: 'app-nav no-print',
          'aria-label': 'App',
          children: (0, o.jsx)('div', {
            className: 'container app-nav-inner',
            children: d.map((s) => {
              let i = [s.href, ...(s.tambien ?? [])].some((e) => a === e || a?.startsWith(`${e}/`));
              return (0, o.jsxs)(
                n(),
                {
                  href: s.href,
                  className: `app-nav-item${i ? ' on' : ''}`,
                  'aria-current': i ? 'page' : void 0,
                  children: [
                    (0, o.jsxs)('span', {
                      className: 'app-nav-ic',
                      children: [
                        (0, o.jsx)(l.I, { name: s.icon, size: 22 }),
                        '/mis-pisos' === s.href && e
                          ? (0, o.jsx)('span', {
                              className: 'app-nav-count',
                              'aria-label': `${e} guardados`,
                              children: e,
                            })
                          : null,
                      ],
                    }),
                    (0, o.jsx)('span', { className: 'app-nav-l desk-only', children: s.label }),
                    (0, o.jsx)('span', { className: 'app-nav-l mob-only', children: s.corto }),
                  ],
                },
                s.href,
              );
            }),
          }),
        });
      }
    },
    6511: (a, e, s) => {
      'use strict';
      s.d(e, { s: () => r });
      var o = s(5155);
      let i = (a) => Math.round(a).toLocaleString('es-ES', { useGrouping: 'always' });
      function r({ inf: a, compacto: e }) {
        let s = a.referencia;
        if (!a.precioM2 || !s) return null;
        let r = Math.round(100 * s.pct),
          n = r > 3,
          t = r < -3,
          l = 1.08 * Math.max(a.precioM2, s.eurM2),
          c =
            'tasacion' === s.tipo
              ? e
                ? `Media ${s.municipio ?? 'municipio'}`
                : `Media de todo ${s.municipio ?? 'el municipio'}`
              : 'comparables' === s.tipo
                ? `Tus ${s.n} pisos de la zona`
                : 'Tu zona';
        return (0, o.jsxs)('div', {
          className: `pref${e ? ' compacto' : ''}`,
          children: [
            (0, o.jsxs)('div', {
              className: 'pref-fila',
              children: [
                (0, o.jsx)('span', { children: 'Este piso' }),
                (0, o.jsx)('span', {
                  className: 'pref-bar',
                  children: (0, o.jsx)('i', {
                    className: n ? 'caro' : '',
                    style: { width: `${(a.precioM2 / l) * 100}%` },
                  }),
                }),
                (0, o.jsxs)('b', { children: [i(a.precioM2), ' €/m\xb2'] }),
              ],
            }),
            (0, o.jsxs)('div', {
              className: 'pref-fila',
              children: [
                (0, o.jsx)('span', { children: c }),
                (0, o.jsx)('span', {
                  className: 'pref-bar',
                  children: (0, o.jsx)('i', {
                    className: 'ref',
                    style: { width: `${(s.eurM2 / l) * 100}%` },
                  }),
                }),
                (0, o.jsxs)('b', { children: [i(s.eurM2), ' €/m\xb2'] }),
              ],
            }),
            (0, o.jsxs)('p', {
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
              !e &&
              (0, o.jsxs)('p', {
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
    8054: (a, e, s) => {
      'use strict';
      s.d(e, { Rl: () => t, rx: () => n });
      var o = s(3417);
      let i = (a) =>
          new Intl.NumberFormat('es-ES', {
            maximumFractionDigits: 0,
            useGrouping: 'always',
          }).format(Math.round(a)) + ' €',
        r = 1 / 3;
      function n(a, e, s, t = new Date()) {
        if (s?.final) {
          let e = Math.max(0, a.precio - s.final.precio);
          return {
            tipo: 'cerrado',
            ahorro: e,
            texto: `Cerrado en ${i(s.final.precio)}: ${i(e)} menos de lo que ped\xedan.`,
          };
        }
        let l = s?.movs ?? [];
        if (!l.length)
          return {
            tipo: 'primera',
            importe: a.oferta.inicial,
            texto: 'Empieza por tu primera oferta, por escrito y con plazo.',
            mensaje: (0, o.Vj)(a, e),
          };
        let c = l[l.length - 1],
          d = [...(s?.movs ?? [])].reverse().find((a) => 'yo' === a.quien) ?? null;
        if ('yo' === c.quien)
          return {
            tipo: 'esperar',
            texto:
              'Espera su respuesta 2 o 3 d\xedas. Si no contestan, pregunta si han trasladado tu oferta al propietario: no subas sin respuesta.',
          };
        let u = c.importe,
          p = d?.importe ?? a.oferta.inicial,
          { objetivoMin: m, techo: h } = a.oferta,
          f = (function (a) {
            let e = [];
            a.totalArreglos > 0 &&
              e.push(`hay que invertir unos ${i(a.totalArreglos)} en obras para vivir en \xe9l`);
            let s = a.alertas.find((a) => 'm2-registro' === a.id || 'm2-catastro' === a.id);
            for (let o of (s && e.push(s.titulo.charAt(0).toLowerCase() + s.titulo.slice(1)),
            a.referencia &&
              a.referencia.pct > 0.03 &&
              e.push(
                `el precio est\xe1 un ${Math.round(100 * a.referencia.pct)} % por encima de ${'comparables' === a.referencia.tipo ? 'otros pisos de la zona' : 'la referencia de la zona'}`,
              ),
            a.alertas))
              o.ajuste > 0 &&
                'sobreprecio' !== o.id &&
                e.push(o.titulo.replace(/:.*/, '').toLowerCase());
            return (
              0 === a.financiacion && e.push('pago al contado, sin esperar al banco'),
              e.push('puedo firmar arras en pocos d\xedas'),
              [...new Set(e)]
            );
          })(a),
          b = f[Math.min(l.filter((a) => 'yo' === a.quien).length - 1, f.length - 1)] ?? f[0],
          g = new Date(t.getTime() + 3 * 864e5).toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          });
        if (u <= m)
          return {
            tipo: 'aceptar',
            importe: u,
            texto: `${i(u)} est\xe1 dentro de tu objetivo: ac\xe9ptalo por escrito antes de que cambien de idea.`,
            mensaje: `Hola,

Acepto ${i(u)}. Para avanzar, \xbfme envi\xe1is la nota simple actualizada y el borrador de las arras?

Gracias.`,
          };
        if (p >= h || u <= p)
          return {
            tipo: 'plantarse',
            importe: p,
            texto:
              p > h
                ? `Tu oferta ya pasa de tu techo (${i(h)}). No subas m\xe1s: di que ${i(p)} es tu \xfaltima oferta.`
                : `Ya est\xe1s en tu techo (${i(h)}). No subas m\xe1s: di que es tu \xfaltima oferta. Muchas veces vuelven.`,
            mensaje: `Hola,

Entiendo vuestra posici\xf3n. ${i(p)} es mi \xfaltima oferta: ${b}. La mantengo hasta el ${g}.

Un saludo.`,
          };
        let v = Math.min(h, u, Math.max(p + 500, 500 * Math.round((p + (u - p) * r) / 500)));
        return v >= u && u <= h
          ? {
              tipo: 'aceptar',
              importe: u,
              texto: `Os separan menos de 500 € y ${i(u)} no pasa de tu techo: cierra.`,
              mensaje: `Hola,

Acepto ${i(u)}. \xbfMe envi\xe1is la nota simple y el borrador de las arras?

Gracias.`,
            }
          : {
              tipo: 'subir',
              importe: v,
              texto: `Sube a ${i(v)}: un tercio de lo que os separa, con un motivo. Tu techo es ${i(h)}.`,
              mensaje: `Hola,

Gracias por la respuesta. Puedo subir a ${i(v)}: ${b}. Es mi oferta por escrito, v\xe1lida hasta el ${g}.

Un saludo.`,
            };
      }
      function t(a) {
        let e = a.reduce((a, e) => a + (e.final ? Math.max(0, e.precio - e.final) : 0), 0),
          s = a.filter((a) => a.final).length,
          o = a.filter((a) => a.activo && !a.final && a.objetivoMin);
        return {
          real: e,
          cerrados: s,
          potencial: o.reduce((a, e) => a + Math.max(0, e.precio - e.objetivoMin), 0),
          activos: o.length,
        };
      }
    },
    8913: (a, e, s) => {
      'use strict';
      s.d(e, { FB: () => i, Fb: () => r });
      var o = s(5704);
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
      o.env.NEXT_PUBLIC_SITE_URL ??
        (o.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${o.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      let r = (a) =>
        new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(a);
    },
    9405: (a, e, s) => {
      'use strict';
      s.d(e, { MisPisos: () => v });
      var o = s(5155),
        i = s(2115),
        r = s(2619),
        n = s.n(r),
        t = s(63),
        l = s(8913),
        c = s(9463),
        d = s(1295),
        u = s(8054),
        p = s(4609),
        m = s(9977),
        h = s(5690),
        f = s(5193),
        b = s(2477),
        g = s(6511);
      function v() {
        let a = (0, t.useRouter)(),
          [e, s] = (0, i.useState)(null),
          [r, v] = (0, i.useState)('activos'),
          [j, x] = (0, i.useState)([]),
          [y, M] = (0, i.useState)('');
        (0, i.useEffect)(() => {
          let a = () => {
            s((0, c.p0)());
            v((selected) =>
              selected === 'activos' ||
              selected === 'todos' ||
              c.SE.some((status) => status.id === selected)
                ? selected
                : 'activos',
            );
          };
          return (a(), window.addEventListener(c.vl, a), () => window.removeEventListener(c.vl, a));
        }, []);
        let N = (0, i.useMemo)(
            () =>
              (0, c.BI)(e ?? [], y)
                .filter((a) =>
                  'activos' === r
                    ? (a.estado ?? 'interesa') !== 'descartado'
                    : 'todos' === r || (a.estado ?? 'interesa') === r,
                )
                .map((a) => ({ g: a, inf: (0, c.qs)(a, e ?? []) })),
            [e, r, y],
          ),
          E = (0, i.useMemo)(() => {
            let a = e ?? [];
            return (0, u.Rl)(
              a.map((e) => ({
                precio: e.precio,
                final: e.negociacion?.final?.precio ?? null,
                objetivoMin: (0, c.qs)(e, a)?.oferta.objetivoMin ?? null,
                activo: (e.estado ?? 'interesa') !== 'descartado',
              })),
            );
          }, [e]);
        return (0, o.jsxs)(o.Fragment, {
          children: [
            (0, o.jsx)(h.D, {}),
            (0, o.jsx)('section', {
              className: 'section mp',
              children: (0, o.jsxs)('div', {
                className: 'container',
                children: [
                  (0, o.jsxs)('div', {
                    className: 'mp-cab',
                    children: [
                      (0, o.jsxs)('div', {
                        children: [
                          (0, o.jsx)('h1', { className: 'mc-h1', children: 'Mis pisos' }),
                          (0, o.jsx)('p', {
                            className: 'muted',
                            children: e?.length
                              ? `${e.length} guardado${1 === e.length ? '' : 's'} \xb7 ord\xe9nalos seg\xfan avanzas`
                              : 'Tus pisos, su precio real y tu visita',
                          }),
                        ],
                      }),
                      (0, o.jsxs)(n(), {
                        href: '/analizar',
                        className: 'btn btn-sm btn-primary',
                        children: [(0, o.jsx)(m.I, { name: 'plus', size: 16 }), ' A\xf1adir'],
                      }),
                    ],
                  }),
                  null === e
                    ? (0, o.jsx)('p', {
                        className: 'muted',
                        role: 'status',
                        children: 'Cargando tus pisos…',
                      })
                    : 0 === e.length
                      ? (0, o.jsxs)('div', {
                          className: 'card empty',
                          children: [
                            (0, o.jsx)('span', {
                              className: 'icon-box',
                              children: (0, o.jsx)(m.I, { name: 'home', size: 30 }),
                            }),
                            (0, o.jsx)('h2', { children: 'A\xfan no tienes pisos guardados' }),
                            (0, o.jsx)('p', {
                              children:
                                'Pega el anuncio de un piso que te guste: en un minuto sabes si est\xe1 en precio, qu\xe9 revisar y cu\xe1nto ofrecer. Se guarda aqu\xed solo.',
                            }),
                            (0, o.jsx)('div', {
                              className: 'btn-row',
                              children: (0, o.jsxs)(n(), {
                                href: '/analizar',
                                className: 'btn btn-lg btn-primary',
                                children: [
                                  'Analiza tu primer piso ',
                                  (0, o.jsx)(m.I, { name: 'arrow', size: 18 }),
                                ],
                              }),
                            }),
                          ],
                        })
                      : (0, o.jsxs)(o.Fragment, {
                          children: [
                            (E.real > 0 || E.potencial > 0) &&
                              (0, o.jsx)('div', {
                                className: 'mp-ahorro',
                                role: 'status',
                                children:
                                  E.real > 0
                                    ? (0, o.jsxs)(o.Fragment, {
                                        children: [
                                          (0, o.jsx)('span', { children: 'Has negociado' }),
                                          (0, o.jsxs)('b', {
                                            children: [(0, l.Fb)(E.real), ' menos'],
                                          }),
                                          (0, o.jsxs)('span', {
                                            children: [
                                              'en ',
                                              1 === E.cerrados ? 'tu piso' : `${E.cerrados} pisos`,
                                              ' frente a lo que ped\xedan.',
                                            ],
                                          }),
                                        ],
                                      })
                                    : (0, o.jsxs)(o.Fragment, {
                                        children: [
                                          (0, o.jsx)('span', {
                                            children: 'Si cierras en tu objetivo, pagas de media',
                                          }),
                                          (0, o.jsxs)('b', {
                                            children: [
                                              (0, l.Fb)(
                                                100 *
                                                  Math.round(
                                                    E.potencial / Math.max(1, E.activos) / 100,
                                                  ),
                                              ),
                                              ' menos por piso',
                                            ],
                                          }),
                                          (0, o.jsxs)('span', {
                                            children: [
                                              'de lo que piden (',
                                              E.activos,
                                              ' piso',
                                              1 === E.activos ? '' : 's',
                                              ' activo',
                                              1 === E.activos ? '' : 's',
                                              '). Apunta cada oferta en su ficha y te guiamos.',
                                            ],
                                          }),
                                        ],
                                      }),
                              }),
                            e.length >= 4 &&
                              (0, o.jsx)('input', {
                                type: 'search',
                                className: 'input mp-buscar',
                                placeholder: 'Busca por nombre, barrio, notas o precio',
                                value: y,
                                onChange: (a) => M(a.target.value),
                                'aria-label': 'Buscar en Mis pisos',
                              }),
                            (0, o.jsx)('div', {
                              className: 'mp-filtros',
                              role: 'tablist',
                              'aria-label': 'Filtrar por estado',
                              children: [
                                ...['activos', 'todos', ...c.SE.map((a) => a.id)].map((a) => {
                                  let s = (e ?? []).filter((e) =>
                                    'activos' === a
                                      ? (e.estado ?? 'interesa') !== 'descartado'
                                      : 'todos' === a || (e.estado ?? 'interesa') === a,
                                  ).length;
                                  return 'activos' === a ||
                                    'todos' === a ||
                                    a.startsWith('custom_') ||
                                    s
                                    ? (0, o.jsxs)(
                                        'button',
                                        {
                                          role: 'tab',
                                          'aria-selected': r === a,
                                          onClick: () => v(a),
                                          children: [
                                            'activos' === a
                                              ? 'Activo'
                                              : 'todos' === a
                                                ? 'Todos'
                                                : (c.SE.find((e) => e.id === a)?.t ?? 'Estado'),
                                            ' ',
                                            (0, o.jsx)('span', { children: s }),
                                          ],
                                        },
                                        a,
                                      )
                                    : null;
                                }),
                                (0, o.jsx)(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'mp-manage-statuses',
                                    onClick: () => window.PISITO_OPEN_STATUS_MANAGER?.(),
                                    children: 'Gestionar estados',
                                  },
                                  'manage',
                                ),
                              ],
                            }),
                            (0, o.jsx)('ul', {
                              className: 'piso-list',
                              children: N.map(({ g: a, inf: e }) => {
                                let s = f.T[e?.veredicto ?? a.veredicto],
                                  i = (0, p.BO)(a.piso),
                                  r = i.filter((e) => a.visita?.[e.id]).length,
                                  t = i.filter((e) => a.visita?.[e.id] === 'ojo').length,
                                  u = j.includes(a.id);
                                return (0, o.jsxs)(
                                  'li',
                                  {
                                    className: `piso-card${u ? ' sel' : ''}`,
                                    children: [
                                      (0, o.jsxs)(n(), {
                                        href: `/mis-pisos/piso?id=${a.id}`,
                                        className: 'mp-link',
                                        children: [
                                          (0, o.jsxs)('div', {
                                            className: 'piso-top',
                                            children: [
                                              (0, o.jsx)(d.m, {
                                                piso: a.piso,
                                                className: 'mp-foto',
                                              }),
                                              (0, o.jsxs)('div', {
                                                style: { minWidth: 0, flex: 1 },
                                                children: [
                                                  (0, o.jsx)('span', {
                                                    className: `mp-estado e-${a.estado ?? 'interesa'}`,
                                                    children:
                                                      c.SE.find(
                                                        (e) => e.id === (a.estado ?? 'interesa'),
                                                      )?.t ?? 'Estado personalizado',
                                                  }),
                                                  (0, o.jsxs)('h3', {
                                                    children: [
                                                      a.nombre ||
                                                        a.piso.zona ||
                                                        a.piso.municipio ||
                                                        a.titulo,
                                                      a.piso.obraNueva &&
                                                        (0, o.jsx)('span', {
                                                          className: 'mp-nueva',
                                                          children: 'Obra nueva',
                                                        }),
                                                    ],
                                                  }),
                                                  (0, o.jsx)('div', {
                                                    className: 'xsmall',
                                                    children: [
                                                      a.piso.habitaciones
                                                        ? `${a.piso.habitaciones} hab.`
                                                        : null,
                                                      a.piso.m2 ? `${a.piso.m2} m\xb2` : null,
                                                      (a.nombre || a.piso.zona) && a.piso.municipio
                                                        ? a.piso.municipio
                                                        : null,
                                                      a.piso.garaje === true
                                                        ? 'Garaje'
                                                        : a.piso.garaje === false
                                                          ? 'Sin garaje'
                                                          : 'Garaje sin confirmar',
                                                      a.piso.anio ? `A\xf1o ${a.piso.anio}` : null,
                                                      `Guardado el ${(0, c.By)(a.fecha)}`,
                                                    ]
                                                      .filter(Boolean)
                                                      .join(' \xb7 '),
                                                  }),
                                                ],
                                              }),
                                              (0, o.jsxs)('div', {
                                                className: 'mp-dcha',
                                                children: [
                                                  e &&
                                                    (() => {
                                                      let s = (0, b.d)(e, a.piso);
                                                      return (0, o.jsxs)('span', {
                                                        className: `mp-score s-${s.tono}`,
                                                        title: `Nota del piso: ${s.etiqueta}`,
                                                        children: [
                                                          s.global,
                                                          (0, o.jsx)('small', { children: '/100' }),
                                                        ],
                                                      });
                                                    })(),
                                                  (0, o.jsx)('span', {
                                                    className: `badge ${s.badge}`,
                                                    children: s.t,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, o.jsxs)('div', {
                                            className: 'mp-precios',
                                            children: [
                                              (0, o.jsxs)('div', {
                                                children: [
                                                  (0, o.jsx)('b', {
                                                    children: (0, l.Fb)(a.precio),
                                                  }),
                                                  (0, o.jsx)('span', { children: 'Piden' }),
                                                ],
                                              }),
                                              e &&
                                                (0, o.jsxs)('div', {
                                                  children: [
                                                    (0, o.jsx)('b', {
                                                      children: (0, l.Fb)(e.oferta.inicial),
                                                    }),
                                                    (0, o.jsx)('span', {
                                                      children: 'Tu 1.\xaa oferta',
                                                    }),
                                                  ],
                                                }),
                                              e &&
                                                (0, o.jsxs)('div', {
                                                  children: [
                                                    (0, o.jsx)('b', {
                                                      children: (0, l.Fb)(e.costeReal),
                                                    }),
                                                    (0, o.jsx)('span', { children: 'Coste real' }),
                                                  ],
                                                }),
                                            ],
                                          }),
                                          e && (0, o.jsx)(g.s, { inf: e, compacto: !0 }),
                                          (0, o.jsxs)('div', {
                                            className: 'mp-meta',
                                            children: [
                                              (0, o.jsxs)('span', {
                                                children: [
                                                  (0, o.jsx)(m.I, { name: 'clipboard', size: 14 }),
                                                  ' Visita ',
                                                  r,
                                                  '/',
                                                  i.length,
                                                  t ? ` \xb7 ${t} ojo` : '',
                                                ],
                                              }),
                                              (0, o.jsxs)('span', {
                                                className: a.piso.nota ? 'mp-ok' : '',
                                                children: [
                                                  (0, o.jsx)(m.I, {
                                                    name: a.piso.nota ? 'check' : 'file',
                                                    size: 14,
                                                  }),
                                                  ' ',
                                                  a.piso.nota
                                                    ? 'Nota simple revisada'
                                                    : 'Sin nota simple',
                                                ],
                                              }),
                                              a.notas &&
                                                (0, o.jsxs)('span', {
                                                  className: 'mp-nota',
                                                  children: [
                                                    (0, o.jsx)(m.I, { name: 'pen', size: 14 }),
                                                    ' ',
                                                    a.notas.slice(0, 60),
                                                    a.notas.length > 60 ? '…' : '',
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, o.jsxs)('label', {
                                        className: 'check-pill mp-comp',
                                        children: [
                                          (0, o.jsx)('input', {
                                            type: 'checkbox',
                                            checked: u,
                                            disabled: !u && j.length >= c.$3,
                                            onChange: () => {
                                              var e;
                                              return (
                                                (e = a.id),
                                                void x((a) =>
                                                  a.includes(e)
                                                    ? a.filter((a) => a !== e)
                                                    : a.length < c.$3
                                                      ? [...a, e]
                                                      : a,
                                                )
                                              );
                                            },
                                          }),
                                          'Comparar',
                                        ],
                                      }),
                                    ],
                                  },
                                  a.id,
                                );
                              }),
                            }),
                            0 === N.length &&
                              (0, o.jsx)('p', {
                                className: 'muted',
                                children: y
                                  ? 'Ning\xfan piso coincide con tu b\xfasqueda.'
                                  : 'No hay pisos en este estado.',
                              }),
                            j.length > 0 &&
                              (0, o.jsxs)('div', {
                                className: 'compare-bar',
                                role: 'region',
                                'aria-label': 'Comparar seleccionados',
                                children: [
                                  (0, o.jsx)('span', {
                                    children:
                                      1 === j.length
                                        ? 'Marca otro m\xe1s'
                                        : `${j.length} de ${c.$3} seleccionados`,
                                  }),
                                  (0, o.jsxs)('button', {
                                    type: 'button',
                                    className: 'btn btn-light',
                                    disabled: j.length < 2,
                                    onClick: () =>
                                      window.location.assign(
                                        window.PISITO_BASE
                                          ? window.PISITO_BASE + `comparar/?ids=${j.join(',')}`
                                          : `/comparar.html?ids=${j.join(',')}`,
                                      ),
                                    children: [
                                      'Comparar ',
                                      (0, o.jsx)(m.I, { name: 'arrow', size: 16 }),
                                    ],
                                  }),
                                ],
                              }),
                            (0, o.jsx)('p', {
                              className: 'xsmall muted',
                              style: { marginTop: 20 },
                              children:
                                'Los informes orientan, no certifican. Con tu cuenta, tus pisos se guardan tambi\xe9n en la nube.',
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
    9903: (a, e, s) => {
      Promise.resolve().then(s.bind(s, 9405));
    },
  },
  (a) => {
    (a.O(0, [8033, 9977, 7582, 9463, 8441, 4197, 7358], () => a((a.s = 9903))), (_N_E = a.O()));
  },
]);
