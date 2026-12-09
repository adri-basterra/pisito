'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9463],
  {
    2084: (e, a, o) => {
      o.d(a, { CT: () => i, Xh: () => l, Y: () => s, it: () => c });
      let i = [
          { id: 'listo', t: 'Para entrar a vivir', d: 'Pintura y poco m\xe1s' },
          { id: 'instalaciones', t: 'Cambiar instalaciones', d: 'Electricidad y fontaner\xeda' },
          { id: 'integral', t: 'Reforma integral', d: 'Cocina, ba\xf1os, suelos e instalaciones' },
          { id: 'ruina', t: 'Hay que hacerlo casi todo', d: 'Tirar tabiques y empezar de cero' },
        ],
        n = { integralM2: [500, 900], instalaciones: [8e3, 15e3], ventanas: [3e3, 1e4] },
        r = (e) => 100 * Math.round(e / 100),
        t = (e, a) => r((e + a) / 2);
      function s(e) {
        return e.obra ?? (e.paraReformar ? 'integral' : null);
      }
      function l(e, a = {}) {
        let o = (...e) => e.some((e) => 'ojo' === a[e]),
          i = [],
          c = (a) => {
            let o = ((a) => {
              let o = e.arreglos?.[a];
              return 'number' == typeof o && Number.isFinite(o) && o >= 0 ? Math.round(o) : null;
            })(a.id);
            i.push({
              id: a.id,
              t: a.t,
              min: a.min,
              max: a.max,
              por: a.por,
              euros: o ?? a.estimado,
              tuyo: null !== o,
            });
          },
          u = s(e);
        if (('integral' === u || 'ruina' === u) && e.m2) {
          let [a, o] = n.integralM2,
            i = r(e.m2 * ('ruina' === u ? t(a, o) : a)),
            s = r(e.m2 * o);
          c({
            id: 'reforma',
            t: 'ruina' === u ? 'Rehacerlo casi entero' : 'Reforma integral',
            min: i,
            max: s,
            estimado: 'ruina' === u ? s : t(i, s),
            por: `${e.m2} m\xb2 \xd7 ${'ruina' === u ? `${t(a, o)}–${o}` : `${a}–${o}`} €/m\xb2. Incluye instalaciones y ventanas.`,
          });
        } else {
          if ('instalaciones' === u || o('cuadro', 'enchufes', 'cables', 'presion', 'tuberias')) {
            let [e, a] = n.instalaciones;
            c({
              id: 'instalaciones',
              t: 'Electricidad y fontaner\xeda',
              min: e,
              max: a,
              estimado: t(e, a),
              por:
                'instalaciones' === u
                  ? 'Has marcado que hay que cambiar instalaciones.'
                  : 'Lo marcaste como \xabOjo\xbb en la visita.',
            });
          }
          if (o('ventanas')) {
            let [e, a] = n.ventanas;
            c({
              id: 'ventanas',
              t: 'Ventanas y aislamiento',
              min: e,
              max: a,
              estimado: t(e, a),
              por: 'Lo marcaste como \xabOjo\xbb en la visita.',
            });
          }
        }
        return (
          o('manchas', 'capilaridad') &&
            c({
              id: 'humedades',
              t: 'Humedades',
              min: null,
              max: null,
              estimado: null,
              por: 'Depende del origen: pide presupuesto y ponlo aqu\xed.',
            }),
          o('grietas', 'puertas') &&
            c({
              id: 'estructura',
              t: 'Grietas o suelos con pendiente',
              min: null,
              max: null,
              estimado: null,
              por: 'Necesita informe de un t\xe9cnico antes de ofertar.',
            }),
          i
        );
      }
      let c = (e) => e.reduce((e, a) => e + (a.euros ?? 0), 0);
    },
    2229: (e, a, o) => {
      o.d(a, { f: () => i });
      function i(e, a = new Date().getFullYear()) {
        if (!e || e < 1800 || e > a + 3) return [];
        let o = a - e,
          n = [];
        return (
          o >= 50
            ? n.push({
                id: 'ite',
                nivel: 'ambar',
                titulo: 'Inspecci\xf3n t\xe9cnica obligatoria',
                detalle: `Con ${o} a\xf1os, el edificio debe tener pasada la inspecci\xf3n t\xe9cnica (ITE/IEE). En muchas ciudades se exige antes.`,
                pedir:
                  'Pide el informe de la \xfaltima ITE/IEE y si quedan deficiencias por arreglar.',
              })
            : o >= 30 &&
              n.push({
                id: 'ite',
                nivel: 'info',
                titulo: 'Inspecci\xf3n t\xe9cnica seg\xfan tu ciudad',
                detalle:
                  'Muchas comunidades y ayuntamientos exigen la ITE desde los 30–45 a\xf1os del edificio.',
                pedir: 'Pregunta si el edificio tiene ITE y con qu\xe9 resultado.',
              }),
          e >= 1950 &&
            e <= 1975 &&
            n.push({
              id: 'aluminosis',
              nivel: 'ambar',
              titulo: '\xc9poca de la aluminosis',
              detalle:
                'Entre los a\xf1os 50 y 70 se us\xf3 cemento aluminoso en algunos forjados, que con humedad pierde resistencia.',
              pedir:
                'Pregunta si se ha descartado la aluminosis en alguna inspecci\xf3n del edificio.',
            }),
          e < 2002 &&
            n.push({
              id: 'amianto',
              nivel: 'ambar',
              titulo: 'Posible amianto (uralita)',
              detalle:
                'El amianto se prohibi\xf3 en Espa\xf1a en 2001. Antes era com\xfan en bajantes, dep\xf3sitos y cubiertas de fibrocemento.',
              pedir:
                'Pregunta si hay bajantes, dep\xf3sitos o cubierta de fibrocemento y si se han retirado.',
            }),
          e < 1980 &&
            n.push({
              id: 'plomo',
              nivel: 'ambar',
              titulo: 'Posibles tuber\xedas de plomo',
              detalle:
                'Hasta los a\xf1os 70 se instalaban tuber\xedas de plomo para el agua potable.',
              pedir: 'Pregunta si las tuber\xedas generales y las del piso se han cambiado.',
            }),
          e < 1980
            ? n.push({
                id: 'aislamiento',
                nivel: 'info',
                titulo: 'Sin aislamiento t\xe9rmico de origen',
                detalle:
                  'La primera norma de aislamiento es de 1979. Antes, fachadas y cubiertas se hac\xedan sin aislar.',
                pedir:
                  'Mira el certificado energ\xe9tico y pregunta si se ha aislado la fachada o la cubierta.',
              })
            : e < 2007 &&
              n.push({
                id: 'aislamiento',
                nivel: 'info',
                titulo: 'Aislamiento anterior al C\xf3digo T\xe9cnico',
                detalle:
                  'Hecho antes del C\xf3digo T\xe9cnico de 2006: a\xedsla menos que un edificio actual.',
                pedir: 'Mira la letra del certificado energ\xe9tico.',
              }),
          e < 2003 &&
            n.push({
              id: 'electricidad',
              nivel: 'info',
              titulo: 'Instalaci\xf3n el\xe9ctrica anterior a 2002',
              detalle: 'Si no se ha renovado, es anterior al reglamento el\xe9ctrico actual.',
              pedir:
                'Pregunta si se renov\xf3 la instalaci\xf3n y si tiene bolet\xedn el\xe9ctrico.',
            }),
          o < 10 &&
            n.push({
              id: 'garantia',
              nivel: 'ok',
              titulo: 'Estructura en garant\xeda',
              detalle: `Con ${Math.max(o, 0)} a\xf1os, la estructura sigue cubierta por la garant\xeda de 10 a\xf1os del promotor (Ley de Ordenaci\xf3n de la Edificaci\xf3n).`,
              pedir: 'Pide los datos del seguro decenal del edificio.',
            }),
          n
        );
      }
    },
    3417: (e, a, o) => {
      o.d(a, { D0: () => h, PP: () => v, Vj: () => j, W$: () => d, jn: () => m, lO: () => f });
      var i = o(9646),
        n = o(8033),
        r = o(7481),
        t = o(2229),
        s = o(4472),
        l = o(2084),
        c = o(8131),
        u = o(7582);
      let d = 0.1,
        p = new Date().getFullYear(),
        m = [0, 0.7, 0.8, 0.9, 1],
        f = 3,
        b = (e) =>
          new Intl.NumberFormat('es-ES', {
            maximumFractionDigits: 0,
            useGrouping: 'always',
          }).format(Math.round(e)) + ' €',
        g = (e) => 500 * Math.round(e / 500),
        v = 38;
      function h(e, a, o = {}) {
        let m = e.precio,
          v = (0, i.g6)(e.ccaa, m, a.perfil, { ingresosNetosMes: a.ingresosNetos, vpo: e.vpo }),
          j = !!e.obraNueva,
          x = j ? (0, c.Z9)(e.ccaa, m, e.vpo) : null,
          $ = x ? x.tipoIva + x.tipoAjd : v.tipo,
          q = x ? x.iva + x.ajd : m * $,
          M = (0, u.QK)(m),
          E = e.honorariosAparte ? m * u.VI : 0,
          P = m + q + M + E,
          z =
            'number' == typeof a.financiacion && a.financiacion >= 0 && a.financiacion <= 1
              ? a.financiacion
              : u.NQ,
          I = m * z,
          N = I > 0 ? (0, u.gy)(I, a.tipoInteres, 30) : 0,
          C = j ? [] : (0, l.Xh)(e, o.visita),
          S = (0, l.it)(C),
          A = P - I + S,
          L = e.m2 ? m / e.m2 : null,
          T = e.anio ? p - e.anio : null,
          w = a.zonaM2 && e.m2 ? { valor: a.zonaM2 * e.m2, diferencia: m - a.zonaM2 * e.m2 } : null,
          D =
            !w && e.m2 && (o.comparables?.length ?? 0) >= f
              ? (function (e) {
                  let a = e.filter((e) => Number.isFinite(e) && e > 0).sort((e, a) => e - a);
                  if (!a.length) return null;
                  let o = Math.floor(a.length / 2);
                  return a.length % 2 ? a[o] : (a[o - 1] + a[o]) / 2;
                })(o.comparables)
              : null,
          O = w || D || !e.m2 ? null : (0, n.fg)(e.municipio),
          R = w
            ? {
                tipo: 'zona',
                eurM2: a.zonaM2,
                valor: w.valor,
                diferencia: w.diferencia,
                pct: w.diferencia / w.valor,
                municipio: e.municipio,
              }
            : D && e.m2
              ? {
                  tipo: 'comparables',
                  n: o.comparables.length,
                  eurM2: Math.round(D),
                  valor: D * e.m2,
                  diferencia: m - D * e.m2,
                  pct: (m - D * e.m2) / (D * e.m2),
                  municipio: e.municipio,
                }
              : O && e.m2
                ? {
                    tipo: 'tasacion',
                    eurM2: O.eurM2,
                    valor: O.eurM2 * e.m2,
                    diferencia: m - O.eurM2 * e.m2,
                    pct: (m - O.eurM2 * e.m2) / (O.eurM2 * e.m2),
                    municipio: O.municipio,
                    periodo: O.periodo,
                    actualizado: O.actualizado,
                    fuente: O.fuente,
                    url: O.url,
                    tasaciones: O.tasaciones,
                  }
                : null,
          H = e.comunidadMes ? e.comunidadMes + (0, u.Y8)(m) - u.iE : (0, u.Y8)(m),
          F = a.ingresosNetos && a.ingresosNetos > 0 ? a.ingresosNetos : null,
          U = F ? N / F : null,
          _ = [];
        if (F && null !== U && U > u.kx) {
          let e = (N + H) / F;
          _.push({
            id: 'cuota',
            nivel: 'ambar',
            titulo: `La cuota ser\xeda el ${Math.round(100 * U)}% de tus ingresos`,
            detalle:
              U > u.zX
                ? `Pasa del 35% que suelen aceptar los bancos. Con comunidad, IBI y seguros llegar\xedas al ${Math.round(100 * e)}%: no te recomendamos este piso con tus ingresos actuales.`
                : `Te recomendamos no pasar del 30%. Con comunidad, IBI y seguros llegar\xedas al ${Math.round(100 * e)}%${e > u.eG ? ', por encima del 40% que nunca deber\xedas superar' : ''}.`,
            impacto: `${b(N)}/mes`,
            ajuste: 0,
          });
        }
        if (
          (e.ocupado &&
            _.push({
              id: 'ocupado',
              nivel: 'rojo',
              titulo: 'Vivienda ocupada o sin posesi\xf3n',
              detalle:
                'No podr\xe1s entrar a vivir al firmar y los bancos casi nunca lo financian. Desalojar puede llevar meses o a\xf1os.',
              impacto: 'Sin hipoteca',
              pregunta:
                '\xbfEl piso se entrega libre de ocupantes el d\xeda de la firma? \xbfPuedo visitarlo por dentro?',
              ajuste: 0,
            }),
          e.nudaPropiedad &&
            _.push({
              id: 'nuda',
              nivel: 'rojo',
              titulo: 'Nuda propiedad',
              detalle:
                'Compras la propiedad pero otra persona tiene derecho a vivir en ella (normalmente de por vida). No es una vivienda para entrar a vivir.',
              impacto: 'No es para vivir',
              ajuste: 0,
            }),
          e.subasta &&
            _.push({
              id: 'subasta',
              nivel: 'rojo',
              titulo: 'Subasta o cesi\xf3n de remate',
              detalle:
                'Operaci\xf3n con riesgo jur\xeddico, sin visitas y dif\xedcil de hipotecar. Solo con un abogado.',
              impacto: 'Riesgo legal',
              ajuste: 0,
            }),
          e.alquilado &&
            _.push({
              id: 'alquilado',
              nivel: 'rojo',
              titulo: 'Se vende con inquilino',
              detalle:
                'El contrato de alquiler sigue vigente tras la compra: no podr\xe1s entrar a vivir hasta que termine.',
              pregunta:
                '\xbfCu\xe1ndo vence el contrato de alquiler y el inquilino tiene derecho de tanteo?',
              impacto: 'No entras a vivir',
              ajuste: 0,
            }),
          w && w.diferencia > 0.03 * w.valor)
        ) {
          let a = w.diferencia / w.valor;
          _.push({
            id: 'sobreprecio',
            nivel: a > 0.12 ? 'rojo' : 'ambar',
            titulo: 'Pide m\xe1s que el valor de la zona',
            detalle: `El precio est\xe1 un ${Math.round(100 * a)}% por encima de lo que marca la zona para ${e.m2} m\xb2.`,
            impacto: `+${b(w.diferencia)}`,
            pregunta:
              '\xbfC\xf3mo justific\xe1is el precio frente a otros pisos vendidos en la zona?',
            ajuste: Math.min(a / 2, 0.02),
          });
        } else
          R?.tipo === 'comparables' && R.pct > 0.05
            ? _.push({
                id: 'sobreprecio',
                nivel: 'ambar',
                titulo: `M\xe1s caro que tus pisos de ${e.zona ?? 'la zona'}`,
                detalle: `Pide un ${Math.round(100 * R.pct)}% m\xe1s por m\xb2 que la mediana de los ${R.n} pisos que has guardado en la misma zona (${b(R.eurM2)}/m\xb2). Son precios pedidos, no de venta.`,
                impacto: `+${b(R.diferencia)}`,
                pregunta:
                  '\xbfPor qu\xe9 piden m\xe1s por m\xb2 que otros pisos de la misma calle o barrio?',
                ajuste: Math.min(R.pct / 3, 0.015),
              })
            : w ||
              j ||
              R?.tipo !== 'tasacion' ||
              !(R.pct > 0.03) ||
              _.push({
                id: 'sobreprecio',
                nivel: 'ambar',
                titulo: `Por encima del valor tasado medio de ${R.municipio}`,
                detalle: `Pide un ${Math.round(100 * R.pct)}% m\xe1s que el valor tasado medio de ${R.municipio} para ${e.m2} m\xb2 (${b(R.eurM2)}/m\xb2, ${R.periodo}). Es la media del municipio: comp\xe1ralo con pisos de tu barrio.`,
                impacto: `+${b(R.diferencia)}`,
                pregunta:
                  '\xbfC\xf3mo justific\xe1is el precio frente a otros pisos vendidos en la zona?',
                ajuste: Math.min(R.pct / 4, 0.01),
              });
        {
          let e = w && w.valor < m ? w.valor : 0.95 * m,
            a = (m - e) * z;
          z > 0 &&
            _.push({
              id: 'tasacion',
              nivel: 'ambar',
              titulo: 'Si el banco tasa por debajo, pones t\xfa la diferencia',
              detalle: `El banco financia el ${Math.round(100 * z)}% del menor entre precio y tasaci\xf3n. Si tasa en ${b(e)}, necesitar\xe1s ${b(a)} m\xe1s de ahorro.`,
              impacto: `+${b(a)}`,
              ajuste: 0,
            });
        }
        (z > u.NQ &&
          _.push({
            id: 'financiacion',
            nivel: 'info',
            titulo: `Hipoteca del ${Math.round(100 * z)}%`,
            detalle:
              'Por encima del 80% los bancos piden un aval: el aval ICO para j\xf3venes y familias con hijos (si cumples los requisitos de tu comunidad) o una persona avalista. Pregunta a tu banco si lo ofrece.',
            impacto: 'Necesitas aval',
            ajuste: 0,
          }),
          0 === z &&
            _.push({
              id: 'contado',
              nivel: 'info',
              titulo: 'Pagas al contado',
              detalle:
                'Sin hipoteca no dependes de la tasaci\xf3n ni de plazos del banco: es un argumento fuerte para negociar. \xdasalo en tu oferta.',
              impacto: 'A tu favor',
              ajuste: 0.01,
            }),
          e.honorariosAparte &&
            _.push({
              id: 'honorarios',
              nivel: 'ambar',
              titulo: 'Honorarios de agencia aparte',
              detalle:
                'Adem\xe1s del precio pagar\xe1s a la agencia (calculado al 3% + IVA). Se negocia: pregunta el porcentaje exacto.',
              impacto: `+${b(E)}`,
              pregunta:
                '\xbfQu\xe9 porcentaje de honorarios cobr\xe1is al comprador y qu\xe9 incluye?',
              ajuste: 0,
            }),
          e.fotosIA &&
            _.push({
              id: 'fotos',
              nivel: 'ambar',
              titulo: 'Fotos editadas o amuebladas con IA',
              detalle:
                'Lo que ves no es como est\xe1 el piso. Pide fotos sin editar o un v\xeddeo antes de desplazarte.',
              impacto: 'Pide fotos reales',
              pregunta: '\xbfPod\xe9is mandarme fotos sin editar o un v\xeddeo actual?',
              ajuste: 0.005,
            }));
        let B = (e) => C.some((a) => a.id === e && (a.euros ?? 0) > 0);
        if (e.paraReformar && e.m2 && !B('reforma')) {
          let a = g(500 * e.m2),
            o = g(900 * e.m2);
          _.push({
            id: 'reforma',
            nivel: 'ambar',
            titulo: 'Necesita reforma',
            detalle:
              'Una reforma integral orientativa cuesta 500–900 €/m\xb2. No la puedes meter en la hipoteca: sale de tus ahorros.',
            impacto: `${b(a)} – ${b(o)}`,
            pregunta:
              '\xbfHay presupuestos de reforma o informe t\xe9cnico? \xbfSe ha hecho la ITE/IEE del edificio?',
            ajuste: 0.02,
          });
        }
        let V = (e.letra && 'EFG'.includes(e.letra)) || (null !== e.consumo && e.consumo > 170);
        (e.reformado &&
          null !== T &&
          T > 40 &&
          V &&
          _.push({
            id: 'reforma-incoherente',
            nivel: 'ambar',
            titulo: 'Dice reformado, pero no lo parece',
            detalle:
              'Una reforma de verdad suele mejorar ventanas, aislamiento e instalaciones, y eso se nota en la eficiencia energ\xe9tica. Comprueba qu\xe9 se reform\xf3.',
            impacto: 'Verifica',
            pregunta:
              '\xbfQu\xe9 se reform\xf3 exactamente, en qu\xe9 a\xf1o y con qu\xe9 factura o licencia?',
            ajuste: 0.005,
          }),
          null === T ||
            !(T >= 45) ||
            e.paraReformar ||
            B('reforma') ||
            _.push({
              id: 'antiguedad',
              nivel: 'ambar',
              titulo: `Edificio de ${e.anio}: ${T} a\xf1os`,
              detalle: e.reformado
                ? 'Si la reforma no incluy\xf3 electricidad y fontaner\xeda, actualizarlas cuesta 8.000–15.000 €. Revisa tambi\xe9n la ITE/IEE y posibles derramas del edificio.'
                : 'Electricidad y fontaner\xeda probablemente originales. Actualizarlas en un piso medio cuesta 8.000–15.000 €. Revisa la ITE/IEE y si hay derramas.',
              impacto: '8.000 – 15.000 €',
              pregunta:
                '\xbfLa electricidad y las tuber\xedas son originales? \xbfHay derramas aprobadas o previstas?',
              ajuste: B('instalaciones') ? 0 : e.reformado ? 0.005 : 0.01,
            }),
          V &&
            _.push({
              id: 'eficiencia',
              nivel: 'ambar',
              titulo: `Eficiencia energ\xe9tica baja${e.letra ? ` (${e.letra})` : ''}${e.consumo ? ` \xb7 ${e.consumo} kWh/m\xb2` : ''}`,
              detalle:
                'Pagar\xe1s m\xe1s de calefacci\xf3n y aire. Mejorar ventanas y aislamiento cuesta 3.000–10.000 € (hay ayudas auton\xf3micas).',
              impacto: '3.000 – 10.000 €',
              ajuste: B('ventanas') || B('reforma') ? 0 : 0.005,
            }),
          !1 === e.ascensor &&
            null !== e.planta &&
            e.planta >= 3 &&
            _.push({
              id: 'ascensor',
              nivel: 'ambar',
              titulo: `${e.planta}\xaa planta sin ascensor`,
              detalle:
                'Resta valor y salida en reventa. Si la comunidad instala uno, la derrama suele ser de varios miles por vecino.',
              impacto: 'Derrama posible',
              pregunta: '\xbfSe ha planteado instalar ascensor en la comunidad?',
              ajuste: 0.01,
            }),
          0 === e.planta &&
            _.push({
              id: 'bajo',
              nivel: 'info',
              titulo: 'Planta baja',
              detalle:
                'Mira humedades por capilaridad en la parte baja de las paredes, ruido de calle y seguridad.',
              ajuste: 0.005,
            }),
          e.ubicacionOculta &&
            _.push({
              id: 'ubicacion',
              nivel: 'ambar',
              titulo: 'Ubicaci\xf3n oculta',
              detalle:
                'Sin direcci\xf3n no se puede comparar con la zona ni consultar el Catastro. P\xeddela antes de visitar.',
              impacto: 'Pide la direcci\xf3n',
              pregunta: '\xbfCu\xe1l es la direcci\xf3n exacta o la referencia catastral?',
              ajuste: 0,
            }),
          (e.urgencia || e.negociable) &&
            _.push({
              id: 'urgencia',
              nivel: 'info',
              titulo: e.negociable ? 'Admite negociaci\xf3n' : 'El anuncio mete prisa',
              detalle: e.negociable
                ? 'El propio anuncio abre la puerta a negociar: \xfasalo.'
                : '"Urge" u "oportunidad \xfanica" suelen indicar que el vendedor necesita vender. Es palanca para negociar, no para correr.',
              impacto: 'A tu favor',
              pregunta: '\xbfCu\xe1nto tiempo lleva a la venta y ha bajado de precio?',
              ajuste: 0.01,
            }),
          e.vpo &&
            _.push({
              id: 'vpo',
              nivel: 'ambar',
              titulo: 'Vivienda protegida (VPO)',
              detalle:
                'Tiene precio m\xe1ximo de venta y requisitos de ingresos para el comprador. Comprueba que cumples y que el precio es legal.',
              impacto: 'Requisitos',
              pregunta: '\xbfSigue calificada como VPO? \xbfCu\xe1l es el precio m\xe1ximo legal?',
              ajuste: 0,
            }),
          e.interior &&
            _.push({
              id: 'interior',
              nivel: 'info',
              titulo: 'Piso interior',
              detalle: 'Vis\xedtalo de d\xeda para comprobar la luz natural real.',
              ajuste: 0.005,
            }),
          e.comunidadMes &&
            e.comunidadMes > 100 &&
            _.push({
              id: 'comunidad',
              nivel: 'info',
              titulo: `Comunidad alta: ${b(e.comunidadMes)}/mes`,
              detalle: 'S\xfamalo a la cuota: son ' + b(12 * e.comunidadMes) + ' al a\xf1o.',
              ajuste: 0,
            }));
        let k = (0, r.PW)(e.nota, { m2: e.m2, precio: m }),
          Q = (0, s.xb)(e.catastro, { m2: e.m2, precio: m }),
          G = (Q?.euros ?? 0) > (k?.euros ?? 0),
          Y = Math.max(k?.euros ?? 0, Q?.euros ?? 0);
        (Q &&
          G &&
          _.push({
            id: 'm2-catastro',
            nivel: 'ambar',
            titulo: `Faltan ${Math.round(Q.dif)} m\xb2 en el Catastro`,
            detalle: `El Catastro registra ${Q.cat} m\xb2 construidos y el anuncio dice ${e.m2} m\xb2. Al precio del anuncio son ${b(Q.euros)}: ya los hemos descontado de tu oferta.`,
            impacto: `−${b(Q.euros)}`,
            pregunta: `\xbfPor qu\xe9 el Catastro registra ${Q.cat} m\xb2 y el anuncio ${e.m2} m\xb2? \xbfHay obras sin declarar?`,
            ajuste: 0,
          }),
          e.catastro &&
            !(0, s.FU)(e.catastro) &&
            _.push({
              id: 'uso-catastro',
              nivel: 'rojo',
              titulo: `En el Catastro no es vivienda: \xab${e.catastro.uso}\xbb`,
              detalle:
                'Puede ser un local u oficina reconvertido sin cambio de uso. Sin c\xe9dula de habitabilidad, el banco puede no financiarlo y podr\xedas no empadronarte. Pide la licencia de cambio de uso antes de nada.',
              impacto: 'Riesgo legal',
              pregunta:
                '\xbfTiene licencia de cambio de uso a vivienda y c\xe9dula de habitabilidad?',
              ajuste: 0,
            }),
          k &&
            k.euros > 0 &&
            !G &&
            _.push({
              id: 'm2-registro',
              nivel: 'ambar',
              titulo: `Faltan ${Math.round(k.dif)} m\xb2 en el Registro`,
              detalle: `La nota simple registra ${k.reg} m\xb2 y el anuncio dice ${e.m2} m\xb2. Al precio del anuncio son ${b(Y)}: ya los hemos descontado de tu oferta.`,
              impacto: `−${b(Y)}`,
              pregunta: `\xbfPor qu\xe9 la nota simple registra ${k.reg} m\xb2 y el anuncio ${e.m2} m\xb2?`,
              ajuste: 0,
            }));
        let Z = (0, r.wT)(e.nota);
        (Z.some((e) => 'usufructo' !== e.tipo) &&
          _.push({
            id: 'embargo',
            nivel: 'rojo',
            titulo: 'Embargo o anotaci\xf3n en la nota simple',
            detalle:
              'Hay deudas o pleitos inscritos sobre el piso. No firmes arras hasta que se acredite c\xf3mo se cancelan, y cons\xfaltalo con un abogado.',
            impacto: 'Riesgo legal',
            pregunta:
              '\xbfC\xf3mo y cu\xe1ndo se cancelar\xe1 el embargo que aparece en la nota simple?',
            ajuste: 0,
          }),
          Z.some((e) => 'usufructo' === e.tipo) &&
            _.push({
              id: 'usufructo',
              nivel: 'rojo',
              titulo: 'Usufructo en la nota simple',
              detalle:
                'Otra persona tiene derecho a usar el piso. Debe extinguirse en la firma o no podr\xe1s vivir en \xe9l.',
              impacto: 'No entras a vivir',
              pregunta: '\xbfSe extinguir\xe1 el usufructo antes de la firma?',
              ajuste: 0,
            }));
        let J = C.find((e) => 'reforma' === e.id)?.euros ?? 0,
          W =
            R && 'tasacion' !== R.tipo
              ? Math.max(0, Math.round(R.valor - m))
              : e.paraReformar && !e.obra
                ? Math.round(0.5 * J)
                : 0,
          X = Math.max(0, 100 * Math.round((S - W) / 100));
        if (S > 0) {
          let e = C.filter((e) => (e.euros ?? 0) > 0),
            a =
              X < S
                ? ` ${R && 'tasacion' !== R.tipo ? `El precio ya est\xe1 ${b(W)} por debajo de la zona` : 'El anuncio ya avisa de la reforma y el precio suele reflejar parte'}, as\xed que bajamos tu oferta ${b(X)}.`
                : ' Ya lo hemos descontado de tu oferta.';
          _.push({
            id: 'arreglos',
            nivel: 'ambar',
            titulo: `Arreglarlo cuesta unos ${b(S)}`,
            detalle: `${e.map((e) => `${e.t}: ${b(e.euros)}${e.tuyo ? ' (tu presupuesto)' : ''}`).join(' \xb7 ')}.${a} Lo sumamos a tus ahorros necesarios: no entra en la hipoteca.`,
            impacto: `−${b(X)}`,
            pregunta: '\xbfHay presupuestos de obra o informe t\xe9cnico del piso?',
            ajuste: 0,
          });
        }
        if (
          (C.some((e) => 'estructura' === e.id && null === e.euros) &&
            _.push({
              id: 'estructura',
              nivel: 'rojo',
              titulo: 'Posible problema de estructura',
              detalle:
                'Marcaste grietas o suelos con pendiente. Antes de ofertar, que lo vea un arquitecto t\xe9cnico: seg\xfan el informe, el piso puede no compensar. Si te dan presupuesto, ponlo y lo descontamos.',
              impacto: 'Informe t\xe9cnico',
              pregunta:
                '\xbfSab\xe9is de d\xf3nde vienen las grietas? \xbfHay informe t\xe9cnico o la comunidad ha hecho obras de estructura?',
              ajuste: 0,
            }),
          j)
        ) {
          let a = (0, c.B3)(e);
          (_.push({
            id: 'on-negocia',
            nivel: 'info',
            titulo:
              'plano' === a
                ? 'Obra nueva sobre plano: el precio casi no se mueve'
                : 'Obra nueva: negocia lo que rodea al precio',
            detalle: `El promotor tiene lista de precios y rara vez rebaja mucho${'terminada' === a ? ', salvo en las \xfaltimas unidades de una promoci\xf3n terminada: ah\xed s\xed hay margen' : ''}. Pide que incluyan la plaza de garaje o el trastero, mejoras de calidades sin coste o una forma de pago m\xe1s c\xf3moda. Eso tambi\xe9n es pagar menos.`,
            impacto: 'Negocia extras',
            pregunta:
              '\xbfCu\xe1ntas viviendas quedan por vender? \xbfPod\xe9is incluir la plaza de garaje o el trastero?',
            ajuste: 0,
          }),
            _.push({
              id: 'on-impuestos',
              nivel: 'info',
              titulo: `Pagas ${x.nombreIva} y AJD, no ITP`,
              detalle: `En la primera venta del promotor se paga ${x.nombreIva} (${Math.round(100 * x.tipoIva)} %, ${b(x.iva)}) m\xe1s Actos Jur\xeddicos Documentados (${(100 * x.tipoAjd).toLocaleString('es-ES')} %, ${b(x.ajd)}).${x.confirmado ? '' : ' El tipo de tu comunidad es una estimaci\xf3n prudente: conf\xedrmalo con la notar\xeda.'} El ${x.nombreIva} se paga al promotor con cada pago.`,
              impacto: `${b(x.iva + x.ajd)}`,
              ajuste: 0,
            }),
            'plano' === a &&
              (_.push({
                id: 'on-avales',
                nivel: 'ambar',
                titulo: 'Exige el aval de cada pago a cuenta',
                detalle:
                  'Lo que pagues antes de la entrega debe ir a una cuenta especial y estar garantizado con aval bancario o seguro (Ley 38/1999 de Ordenaci\xf3n de la Edificaci\xf3n). Si la obra no se termina, recuperas tu dinero. Pide el certificado de cada pago.',
                impacto: 'Protege tu dinero',
                pregunta:
                  '\xbfLas cantidades a cuenta van a una cuenta especial y est\xe1n avaladas? \xbfMe dar\xe9is el certificado de cada pago?',
                ajuste: 0,
              }),
              _.push({
                id: 'on-entrega',
                nivel: 'ambar',
                titulo: 'Fecha de entrega y penalizaci\xf3n por retraso',
                detalle:
                  'Que el contrato fije la fecha de entrega y qu\xe9 pasa si se retrasa (penalizaci\xf3n o derecho a resolver con devoluci\xf3n de lo pagado y sus intereses).',
                impacto: 'Por escrito',
                pregunta:
                  '\xbfQu\xe9 fecha de entrega fija el contrato y qu\xe9 penalizaci\xf3n hay si se retrasa?',
                ajuste: 0,
              })),
            _.push({
              id: 'on-licencia',
              nivel: 'ambar',
              titulo:
                'plano' === a ? 'Licencia de obras en regla' : 'Licencia de primera ocupaci\xf3n',
              detalle:
                'plano' === a
                  ? 'Antes de pagar nada, comprueba que la promoci\xf3n tiene licencia de obras concedida.'
                  : 'Sin licencia de primera ocupaci\xf3n (o declaraci\xf3n responsable, seg\xfan el municipio) no podr\xe1s dar de alta luz y agua ni, a veces, hipotecar. Pide tambi\xe9n el certificado final de obra.',
              impacto: 'P\xeddela',
              pregunta:
                'plano' === a
                  ? '\xbfTiene la promoci\xf3n licencia de obras concedida? \xbfCon qu\xe9 n\xfamero y fecha?'
                  : '\xbfTiene licencia de primera ocupaci\xf3n y certificado final de obra?',
              ajuste: 0,
            }),
            _.push({
              id: 'on-calidades',
              nivel: 'info',
              titulo: 'Memoria de calidades en el contrato',
              detalle:
                'Lo que te ense\xf1an en el piso piloto o en el folleto debe ir firmado como anexo del contrato: suelos, carpinter\xedas, cocina, climatizaci\xf3n. Si no est\xe1 por escrito, pueden cambiarlo.',
              pregunta: '\xbfLa memoria de calidades ir\xe1 como anexo firmado del contrato?',
              ajuste: 0,
            }),
            _.push({
              id: 'on-garantias',
              nivel: 'info',
              titulo: 'Tus garant\xedas por ley',
              detalle:
                'El promotor responde 1 a\xf1o de los acabados, 3 a\xf1os de la habitabilidad (humedades, aislamiento, instalaciones) y 10 a\xf1os de la estructura, con seguro decenal (Ley de Ordenaci\xf3n de la Edificaci\xf3n). En la entrega, apunta por escrito cada desperfecto.',
              pregunta:
                '\xbfTiene contratado el seguro decenal? \xbfC\xf3mo se gestionan los repasos tras la entrega?',
              ajuste: 0,
            }),
            z > 0 &&
              _.push({
                id: 'on-subrogacion',
                nivel: 'info',
                titulo: 'No tienes que quedarte la hipoteca del promotor',
                detalle:
                  'Te ofrecer\xe1n subrogarte a su pr\xe9stamo. Puede convenir o no: comp\xe1ralo con otras ofertas por coste total antes de aceptar.',
                ajuste: 0,
              }));
        }
        let K = Math.min(
            j ? c.UT : 0.03,
            _.reduce((e, a) => e + a.ajuste, 0),
          ),
          ee = j ? c.Qq[(0, c.B3)(e)] : d,
          ea = Y + X,
          eo = (0, u.tR)(0.5 * m),
          ei = m * (1 - ee - K) - ea,
          en = Math.max(eo, (0, u.tR)(ei));
        ei < eo &&
          _.push({
            id: 'no-compensa',
            nivel: 'rojo',
            titulo: 'A este precio no compensa',
            detalle: `Con lo que cuesta arreglarlo, tu oferta tendr\xeda que bajar de la mitad de lo que piden. Busca otro piso o negocia con presupuestos de obra en la mano.`,
            impacto: 'Desc\xe1rtalo o negocia fuerte',
            ajuste: 0,
          });
        let er = [],
          et = _.filter((e) => e.ajuste > 0).sort((e, a) => a.ajuste - e.ajuste),
          es = et.reduce((e, a) => e + a.ajuste, 0),
          el = es > 0 ? K / es : 0;
        for (let e of et)
          er.push({
            t: e.titulo.replace(/:.*/, ''),
            euros: Math.round(m * e.ajuste * el),
            por: 'Defecto que puedes usar como argumento.',
          });
        (Y > 0 &&
          er.push({
            t: G ? 'Metros que no constan en el Catastro' : 'Metros que no constan en el Registro',
            euros: Y,
            por: 'Los metros que dice el anuncio y no est\xe1n inscritos, al precio por m\xb2 que piden.',
          }),
          X > 0 &&
            er.push({
              t: 'Obras para dejarlo habitable',
              euros: X,
              por: 'Lo que cuesta arreglarlo (tu presupuesto o nuestra estimaci\xf3n), menos lo que el precio ya refleja.',
            }));
        let ec = m - en - er.reduce((e, a) => e + a.euros, 0);
        en === eo && ei < eo
          ? er.unshift(
              {
                t: `Margen habitual de negociaci\xf3n`,
                euros: Math.round(m * ee),
                por: 'Los pisos se venden de media un 10 % por debajo de lo que piden (Alfa Inmobiliaria).',
              },
              {
                t: 'L\xedmite: nunca menos de la mitad',
                euros: ec - Math.round(m * ee),
                por: 'Por debajo no tiene sentido ofertar: mejor descartarlo o negociar con presupuestos.',
              },
            )
          : j
            ? er.unshift({
                t: 'Margen en obra nueva',
                euros: ec,
                por: `El promotor tiene lista de precios: pedimos solo un ${Math.round(100 * ee)} % para no romper la negociaci\xf3n (criterio prudente de la app). El resto se gana en extras: garaje, trastero o calidades.`,
              })
            : er.unshift({
                t: 'Margen habitual de negociaci\xf3n',
                euros: ec,
                por: 'Los pisos se venden de media un 10 % por debajo de lo que piden (Alfa Inmobiliaria). Incluye el redondeo.',
              });
        let eu = Math.max(en, g(m * (1 - 0.75 * ee) - ea)),
          ed = Math.max(en, g(m * (1 - 0.5 * ee) - ea)),
          ep = w
            ? Math.max(en, Math.min(m - ea, 100 * Math.round(w.valor / 100) - X))
            : j
              ? m - ea
              : ed;
        (ep <= en && (ep = Math.max(eu, en + 1e3)),
          (eu = Math.max(Math.min(eu, (ed = Math.min(ed, ep))), en)));
        let em = _.filter((e) => 'rojo' === e.nivel).length,
          ef = _.filter(
            (e) => 'ambar' === e.nivel && 'tasacion' !== e.id && !e.id.startsWith('on-'),
          ).length,
          eb = null !== a.ahorro ? Math.max(0, A - a.ahorro) : null,
          eg = em > 0 ? 'rojo' : ef >= 2 || (eb ?? 0) > 0 ? 'ambar' : 'verde',
          ev =
            'rojo' === eg
              ? 'Hay un problema serio. No pagues ninguna se\xf1al sin hablar con un abogado.'
              : 'ambar' === eg
                ? R && R.pct <= 0
                  ? `El precio est\xe1 ${R.pct < -0.05 ? 'por debajo de' : 'en'} la media de la zona, pero el piso tiene puntos que revisar antes de ofrecer.`
                  : 'Puede ser buena compra, pero no a este precio. Resuelve antes las alertas.'
                : j
                  ? 'Obra nueva: el precio se mueve poco. Negocia extras (garaje, trastero, calidades) y exige avales, licencia y calidades por escrito.'
                  : 'Vis\xedtalo con el checklist. Y negocia: en segunda mano casi todos los pisos se venden por debajo.',
          eh = [
            ..._.map((e) => e.pregunta).filter((e) => !!e),
            ...(j ? [] : (0, t.f)(e.anio))
              .filter((e) => 'ambar' === e.nivel && 'ite' !== e.id)
              .map((e) =>
                e.pedir
                  .replace(/^Pregunta si /, '\xbf')
                  .replace(/\.$/, '?')
                  .replace(/^¿(.)/, (e, a) => '\xbf' + a.toUpperCase()),
              ),
            '\xbfPor qu\xe9 venden y cu\xe1nto tiempo lleva el piso a la venta?',
            '\xbfCu\xe1nto se paga de comunidad e IBI al a\xf1o? \xbfHay derramas aprobadas o pendientes?',
            '\xbfMe pod\xe9is enviar la nota simple y el certificado de estar al corriente con la comunidad?',
          ].filter((e, a, o) => o.indexOf(e) === a);
        return {
          veredicto: eg,
          resumen: ev,
          precio: m,
          precioM2: L,
          tipoItp: $,
          itpAplicado: v,
          fiscal: x,
          itp: q,
          gastos: M,
          agencia: E,
          costeReal: P,
          hipoteca: I,
          financiacion: z,
          cuota: N,
          ahorroNecesario: A,
          arreglos: C,
          totalArreglos: S,
          faltaAhorro: eb,
          costesFijos: H,
          esfuerzo: U,
          zona: w,
          referencia: R,
          oferta: {
            inicial: en,
            objetivoMin: eu,
            objetivoMax: ed,
            techo: ep,
            ajustes: K,
            porObra: X,
            desglose: er.filter((e) => 0 !== e.euros),
          },
          alertas: _.sort((e, a) => y(e.nivel) - y(a.nivel)),
          preguntas: eh,
          checklist: (function (e, a) {
            let o = null !== a && a >= 40;
            return [
              {
                area: 'Electricidad',
                items: [
                  'Abre el cuadro el\xe9ctrico: \xbftiene diferencial y magnetot\xe9rmicos modernos?',
                  '\xbfHay enchufes con toma de tierra (tres patillas) en cocina y ba\xf1os?',
                  ...(o
                    ? [
                        '\xbfVes cables de tela o regletas por todas partes? Indica instalaci\xf3n original.',
                      ]
                    : []),
                  'Pregunta la potencia contratada y si hay bolet\xedn el\xe9ctrico.',
                ],
              },
              {
                area: 'Fontaner\xeda y humedades',
                items: [
                  'Abre grifo y ducha a la vez: \xbfpresi\xf3n y agua caliente estables?',
                  'Busca manchas, pintura reciente sospechosa u olor a humedad en techos, esquinas y bajo ventanas.',
                  ...(o
                    ? ['Pregunta si las bajantes y tuber\xedas son de plomo o hierro originales.']
                    : []),
                  ...(0 === e.planta
                    ? [
                        'Mira la parte baja de las paredes: salitre o pintura levantada = capilaridad.',
                      ]
                    : []),
                ],
              },
              {
                area: 'Estructura',
                items: [
                  'Grietas diagonales en paredes o sobre puertas y ventanas (las finas de pintura no preocupan).',
                  'Puertas que no cierran bien o suelos con pendiente.',
                  'Estado de ventanas: \xbfdoble cristal? \xbfcierran sin corrientes?',
                ],
              },
              {
                area: 'Edificio',
                items: [
                  'Portal, escalera y fachada: \xbfbien mantenidos? Es lo que pagar\xe1s en derramas.',
                  ...(!1 === e.ascensor
                    ? ['\xbfHay espacio y proyecto para instalar ascensor?']
                    : ['\xbfEl ascensor est\xe1 adaptado y pas\xf3 la \xfaltima inspecci\xf3n?']),
                  'Pide el acta de la \xfaltima junta: ah\xed salen derramas, obras y morosos.',
                  ...(o ? ['\xbfTiene la ITE/IEE favorable? P\xeddela por escrito.'] : []),
                ],
              },
              {
                area: 'Documentaci\xf3n',
                items: [
                  'Nota simple del Registro (cargas, titulares, embargos): 9 € en registradores.org.',
                  'Referencia catastral y metros en Catastro: \xbfcoinciden con el anuncio?',
                  'Certificado energ\xe9tico y c\xe9dula de habitabilidad (seg\xfan comunidad).',
                  '\xdaltimo recibo del IBI y certificado de deuda cero con la comunidad.',
                ],
              },
            ];
          })(e, T),
        };
      }
      let y = (e) => ('rojo' === e ? 0 : 'ambar' === e ? 1 : 2);
      function j(e, a) {
        if (a.obraNueva) {
          var o = e,
            i = a;
          let n = (i.fase ?? 'terminada') === 'plano';
          return [
            'Hola,',
            '',
            `Me interesa la vivienda${i.zona ? ` de ${i.zona}` : i.municipio ? ` de ${i.municipio}` : ''}. Antes de reservar, querr\xeda proponeros ${b(o.oferta.inicial)}. Si el precio no se puede mover, os propongo que incluy\xe1is la plaza de garaje o el trastero y alguna mejora de calidades sin coste.`,
            '',
            'Para avanzar, necesitar\xeda:',
            ...(n
              ? [
                  '- Que las cantidades a cuenta vayan a cuenta especial y avaladas (Ley 38/1999), con certificado de cada pago',
                  '- La fecha de entrega y la penalizaci\xf3n por retraso en el contrato',
                ]
              : ['- La licencia de primera ocupaci\xf3n y el certificado final de obra']),
            '- La memoria de calidades como anexo firmado del contrato',
            '',
            0 === o.financiacion
              ? 'Pago al contado, as\xed que podr\xeda reservar en cuanto lo cerremos.'
              : 'Tengo la financiaci\xf3n en marcha, as\xed que podr\xeda reservar en cuanto lo cerremos.',
            '',
            'Quedo pendiente de vuestra respuesta.',
          ].join('\n');
        }
        let n = e.alertas.find((e) => 'm2-registro' === e.id),
          r = e.arreglos.filter((e) => (e.euros ?? 0) > 0),
          t = [
            ...(n && a.nota
              ? [
                  `- La nota simple registra ${a.nota.superficieConstruida ?? a.nota.superficieUtil} m\xb2, no los ${a.m2} m\xb2 del anuncio`,
                ]
              : []),
            ...(r.length
              ? [
                  `- Hay que invertir unos ${b(e.totalArreglos)} para dejarlo habitable (${r.map((e) => e.t.toLowerCase()).join(', ')})`,
                ]
              : []),
            ...e.alertas
              .filter((e) => e.ajuste > 0 || 'sobreprecio' === e.id)
              .slice(0, n ? 2 : 3)
              .map((e) => `- ${e.titulo.replace(/:.*/, '')}`),
          ];
        return [
          'Hola,',
          '',
          `Gracias por ense\xf1arme el piso${a.municipio ? ` de ${a.municipio}` : ''}. Me interesa y querr\xeda haceros una oferta de ${b(e.oferta.inicial)}.`,
          ...(t.length ? ['', 'La baso en lo siguiente:', ...t] : []),
          '',
          0 === e.financiacion
            ? 'Pago al contado, sin depender de hipoteca, as\xed que podr\xeda avanzar r\xe1pido si llegamos a un acuerdo.'
            : 'Tengo el ahorro preparado y la financiaci\xf3n en marcha, as\xed que podr\xeda avanzar r\xe1pido si llegamos a un acuerdo.',
          '',
          'Quedo pendiente de vuestra respuesta.',
        ].join('\n');
      }
    },
    4472: (e, a, o) => {
      o.d(a, { $J: () => r, FU: () => s, ns: () => n, xb: () => t });
      var i = o(7481);
      let n = 'https://www1.sedecatastro.gob.es/CYCBienInmueble/OVCBusqueda.aspx';
      function r(e) {
        if ('string' != typeof e) return null;
        let a = e.toUpperCase().replace(/[\s.-]/g, '');
        return /^[0-9A-Z]{7}[0-9A-Z]{7}[0-9]{4}[A-Z]{2}$/.test(a) ? a : null;
      }
      function t(e, a) {
        // Navarra reports principal area separately from shared area.
        if (e?.origen === 'Navarra') return null;
        if (!e?.m2 || !a.m2) return null;
        let o = a.m2 - e.m2;
        return o <= Math.max(i.xv.min, a.m2 * i.xv.pct)
          ? null
          : { cat: e.m2, dif: o, euros: 100 * Math.round((o * a.precio) / a.m2 / 100) };
      }
      let s = (e) => !e?.uso || /residencial|vivienda/i.test(e.uso);
    },
    7089: (e, a, o) => {
      o.d(a, { U: () => t });
      var i = o(3174),
        n = o(8131);
      let r = (e) => Number(e.replace(/\./g, '').replace(',', '.'));
      function t(e) {
        let a = e.replace(/ /g, ' '),
          o = (0, i.m)(a),
          t = (0, i.S)(a),
          s = a.match(/(\d{1,2})\s*(?:hab\.?|habitaciones|dormitorios)/i),
          l = a.match(/consumo\s*:?\s*(\d{1,4}(?:[.,]\d+)?)\s*kwh/i),
          c = a.match(/(?:gastos de )?comunidad\D{0,25}?(\d{1,4}(?:,\d+)?)\s*(?:€|euros)/i),
          u = (function (e) {
            let a = e.match(
              /(?:construid[oa]|construcci[oó]n|a[nñ]o(?: de construcci[oó]n)?|edificio de)\D{0,20}(1[89]\d{2}|20[0-3]\d)/i,
            );
            return a ? Number(a[1]) : null;
          })(a),
          d = (0, n.I6)(a, u);
        // Copied portal pages include recommendations and service links. Legal
        // signals must come from this listing, never from that generic footer.
        let legalEnd = o.search(
            /\b(?:otros anuncios similares a este|servicios de idealista|servicios de fotocasa|sobre idealista)\b/,
          ),
          legalText = legalEnd < 0 ? o : o.slice(0, legalEnd);
        return {
          precio: (function (e) {
            for (let a of e.matchAll(
              /(\d{1,3}(?:[.\s]\d{3})+|\d{5,7})\s*(?:€|euros?)(?!\s*\/)/gi,
            )) {
              let e = r(a[1].replace(/\s/g, '.'));
              if (e >= 2e4 && e <= 1e7) return e;
            }
            return null;
          })(a),
          m2: (function (e) {
            let a = null,
              o = null;
            for (let i of e.matchAll(
              /(\d{2,4}(?:[.,]\d+)?)\s*(?:m²|m2|mts?\b|metros)(?:\s*(construidos|útiles|utiles))?/gi,
            )) {
              let e = Math.round(r(i[1]));
              if (!(e < 15) && !(e > 2e3)) {
                if (i[2] && /constru/i.test(i[2])) return e;
                (i[2] && null === o && (o = e), null === a && (a = e));
              }
            }
            return a ?? o;
          })(a),
          habitaciones: s ? Number(s[1]) : null,
          garaje:
            /\b(?:sin garaje|sin plaza de garaje|no (?:tiene|dispone de) (?:plaza de )?(?:garaje|parking)|without (?:garage|parking))\b/.test(
              legalText,
            )
              ? false
              : /\b(?:garaje opcional|plaza de garaje opcional|garaje no incluido|plaza de garaje no incluida|(?:posibilidad|opci[oó]n) de (?:una )?plaza de garaje|plaza de garaje[^.\n]{0,50}no incluid[ao] en el precio)\b/.test(
                    legalText,
                  )
                ? null
                : /\b(?:garaje incluido|plaza de garaje incluida|plaza de aparcamiento incluida|parking incluido|incluye (?:una )?plaza de garaje|con (?:plaza de )?garaje|dispone de (?:una )?plaza de garaje|garaje y trastero|garage included|parking (?:space )?included|includes (?:a )?(?:garage|parking space))\b/.test(
                      legalText,
                    )
                  ? true
                  : null,
          anio: u,
          obraNueva: d.obraNueva,
          fase: d.fase,
          planta: (function (e) {
            if (/\b(planta baja|bajo exterior|bajo interior|es un bajo|piso bajo)\b/i.test(e))
              return 0;
            let a = e.match(/planta\s*(\d{1,2})\s*[ªº]?/i) ?? e.match(/(\d{1,2})\s*[ªº]\s*planta/i);
            return a ? Number(a[1]) : null;
          })(a),
          ascensor:
            !/sin ascensor|no tiene ascensor/.test(o) &&
            (!!/con ascensor|tiene ascensor|\bascensor\b/.test(o) || null),
          consumo: l ? r(l[1]) : null,
          letra: (function (e) {
            for (let a of [
              /[Cc]onsumo\s*:?\s*[\d.,]+\s*kWh[^\n]{0,20}?\b([A-G])\b/,
              /(?:[Cc]alificaci[oó]n|[Cc]ertificado|[Cc]lase|[Ee]tiqueta)\s+[Ee]nerg[eé]tic[ao][ \t]*:?[ \t]*([A-G])\b/,
            ]) {
              let o = e.match(a);
              if (o) return o[1];
            }
            return null;
          })(a),
          comunidadMes: c ? r(c[1]) : null,
          municipio: t?.municipio ?? null,
          zona: (function (e, a) {
            let o = (e) => {
                let o = e.replace(/\s+/g, ' ').trim();
                return (
                  a &&
                    (o = o.replace(
                      RegExp(`,?\\s*${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*$`, 'i'),
                      '',
                    )),
                  (o = o.replace(/[,.\s-]+$/, '').trim()).length >= 3 &&
                  o.length <= 80 &&
                  !/^\d+$/.test(o)
                    ? o
                    : null
                );
              },
              i = e.match(/^(?:zona|barrio|direcci[oó]n|calle):\s*(.{3,100})$/im);
            if (i) return o(i[1]);
            let n = e.match(
              /(?:^|[^a-záéíóú])(?:piso|casa|[aá]tico|chalet|d[uú]plex|apartamento|vivienda|estudio|adosado|bajo)\b[^\n]{0,40}?\ben venta en\s+([^\n]{3,120})/i,
            );
            return n ? o(n[1]) : null;
          })(a, t?.municipio ?? null),
          ccaa: t?.ccaa ?? null,
          honorariosAparte:
            /honorarios[^.\n]{0,60}(no (estan )?incluidos|aparte|no incluye|a cargo del comprador|adicionales)/.test(
              o,
            ) ||
            /(mas|\+)\s*honorarios/.test(o) ||
            /precio no incluye[^.\n]{0,40}honorarios/.test(o),
          fotosIA:
            /(fotos?|imagen(es)?)[^.\n]{0,60}(\bia\b|inteligencia artificial|editad|virtual|recreacion|generad|retocad)/.test(
              o,
            ) || /home staging virtual|amueblado virtual/.test(o),
          urgencia:
            /\burge\b|urgente|oportunidad unica|no lo dejes escapar|no te lo pierdas|se vende rapido|venta rapida/.test(
              o,
            ),
          negociable: /negociable|bajada de precio|ha bajado|escuchan? ofertas|admite ofertas/.test(
            o,
          ),
          paraReformar:
            /para reformar|a reformar|necesita reforma|para actualizar|a actualizar|para entrar a reformar/.test(
              o,
            ),
          reformado:
            /\breformad[oa]\b|reforma integral|recien reformad|totalmente reformad|a estrenar/.test(
              o,
            ),
          ubicacionOculta:
            /ubicacion aproximada|direccion (aproximada|no disponible|oculta)|calle no disponible|zona aproximada|no muestra la direccion/.test(
              o,
            ),
          ocupado:
            /\bsin posesion\b|\b(?:piso|vivienda|inmueble|propiedad)\s+ocupad[oa]\b|\bocupad[oa]\s+(?:ilegalmente|por terceros|sin titulo)\b|\b(?:con|por)\s+okupas?\b|\bocupacion ilegal\b/.test(
              legalText,
            ),
          alquilado:
            /\balquilad[oa]\s*,?\s*con inquilin[oa]s?\b|\bactualmente\s+(?:se encuentra\s+)?alquilad[oa]\b|\b(?:se vende|vendid[oa])\s+con inquilin[oa]s?\b|\bcon inquilin[oa]s?\b|\bcontrato de arrendamiento\s+(?:vigente|en vigor)\b/.test(
              legalText,
            ),
          nudaPropiedad: /nuda propiedad|usufructo/.test(o),
          subasta: /subasta|cesion de remate|adjudicacion judicial|credito hipotecario/.test(o),
          vpo: /\bvpo\b|proteccion oficial|vivienda protegida|\bvpp\b/.test(o),
          interior:
            !/\bexterior\b/.test(o) &&
            (/\b(piso|vivienda|apartamento|estudio|atico|bajo|duplex|es|planta \S+)\s+interior\b/.test(
              o,
            ) ||
              /(^|\n)\s*interior\s*(\n|$)/.test(o)),
        };
      }
    },
    7481: (e, a, o) => {
      (o.d(a, { xv: () => c, wT: () => d, A4: () => p, PW: () => u, Hs: () => s }),
        o(7089),
        o(3174));
      var i = o(9646);
      i.VG.map((e) => e.id);
      let n = [
        'hipoteca',
        'embargo',
        'anotacion_preventiva',
        'usufructo',
        'servidumbre',
        'afeccion_fiscal',
        'condicion_resolutoria',
        'proteccion_oficial',
        'otra',
      ];
      [...n];
      let r = (e, a) =>
          'string' == typeof e
            ? e
                .replace(/<[^>]*>/g, ' ')
                .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
                .slice(0, a)
            : '',
        t = (e, a, o) =>
          'number' == typeof e && Number.isFinite(e) && e >= a && e <= o
            ? Math.round(100 * e) / 100
            : null;
      function s(e) {
        let a = (Array.isArray(e.cargas) ? e.cargas : [])
            .map((e) => e)
            .filter((e) => e && n.includes(e.tipo))
            .slice(0, 12)
            .map((e) => ({
              tipo: e.tipo,
              importe: t(e.importe, 1, 5e7),
              resumen: r(e.resumen, 140),
            })),
          o = 'string' == typeof e.fecha && /^\d{4}-\d{2}-\d{2}$/.test(e.fecha) ? e.fecha : null;
        return {
          esNota: !0 === e.esNotaSimple,
          nota: {
            superficieConstruida: t(e.superficieConstruida, 10, 5e3),
            superficieUtil: t(e.superficieUtil, 10, 5e3),
            titulares:
              'number' == typeof e.titulares && e.titulares >= 1 && e.titulares <= 50
                ? Math.round(e.titulares)
                : null,
            fecha: o,
            cargas: a,
            observaciones: (Array.isArray(e.observaciones) ? e.observaciones : [])
              .map((e) => r(e, 140))
              .filter(Boolean)
              .slice(0, 3),
          },
        };
      }
      let l = (e) =>
          new Intl.NumberFormat('es-ES', {
            maximumFractionDigits: 0,
            useGrouping: 'always',
          }).format(Math.round(e)) + ' €',
        c = { pct: 0.05, min: 3 };
      function u(e, a) {
        let o = e ? (e.superficieConstruida ?? e.superficieUtil) : null;
        if (!a.m2 || !o || !Number.isFinite(o)) return null;
        let i = a.m2 - o;
        return i < c.min || i / a.m2 < c.pct
          ? { reg: o, dif: 0, euros: 0 }
          : { reg: o, dif: i, euros: 500 * Math.round((i * a.precio) / a.m2 / 500) };
      }
      let d = (e) =>
        (e?.cargas ?? []).filter(
          (e) =>
            'embargo' === e.tipo || 'anotacion_preventiva' === e.tipo || 'usufructo' === e.tipo,
        );
      function p(e, a, o = new Date()) {
        let i = [],
          n = u(e, a);
        if (n && a.m2) {
          let { reg: e, dif: o, euros: r } = n;
          o > 0
            ? i.push({
                id: 'm2',
                nivel: 'ambar',
                titulo: `El Registro dice ${e} m\xb2, el anuncio ${a.m2} m\xb2`,
                detalle: `Hay ${Math.round(o)} m\xb2 que no constan. Al precio del anuncio son ${l(r)}: \xfasalo para bajar la oferta o pide que se regularice antes de firmar.`,
                impacto: `−${l(r)}`,
              })
            : i.push({
                id: 'm2',
                nivel: 'ok',
                titulo: 'La superficie cuadra con el Registro',
                detalle: `${e} m\xb2 en la nota frente a ${a.m2} m\xb2 del anuncio.`,
              });
        }
        let r = (a) => e.cargas.filter((e) => e.tipo === a),
          t = (e) => e.reduce((e, a) => e + (a.importe ?? 0), 0);
        if (r('embargo').length || r('anotacion_preventiva').length) {
          let e = [...r('embargo'), ...r('anotacion_preventiva')];
          i.push({
            id: 'embargo',
            nivel: 'rojo',
            titulo: 'Embargo o anotaci\xf3n preventiva',
            detalle:
              'Hay deudas o pleitos inscritos sobre el piso. No firmes arras hasta que el vendedor acredite c\xf3mo se cancelan, y cons\xfaltalo con un abogado.',
            impacto: t(e) ? l(t(e)) : 'Riesgo legal',
          });
        }
        if (
          (r('usufructo').length &&
            i.push({
              id: 'usufructo',
              nivel: 'rojo',
              titulo: 'Hay un usufructo',
              detalle:
                'Otra persona tiene derecho a usar el piso. Debe extinguirse o renunciarse en la firma: si no, no podr\xe1s vivir en \xe9l.',
            }),
          r('condicion_resolutoria').length &&
            i.push({
              id: 'condicion',
              nivel: 'ambar',
              titulo: 'Condici\xf3n resolutoria',
              detalle:
                'Una venta anterior puede quedar anulada si no se pag\xf3. Pide que se cancele en el Registro antes de firmar.',
            }),
          r('proteccion_oficial').length &&
            i.push({
              id: 'vpo',
              nivel: 'ambar',
              titulo: 'Limitaciones de vivienda protegida',
              detalle:
                'Puede tener precio m\xe1ximo y requisitos para el comprador. Confirma que sigue vigente y que cumples.',
            }),
          r('hipoteca').length)
        ) {
          let e = t(r('hipoteca'));
          i.push({
            id: 'hipoteca',
            nivel: 'info',
            titulo: 'Hipoteca del vendedor',
            detalle:
              'Es normal: se cancela el d\xeda de la firma con tu dinero. Exige que la cancelaci\xf3n conste en la escritura y que los gastos de cancelaci\xf3n los pague el vendedor.',
            ...(e ? { impacto: l(e) } : {}),
          });
        }
        for (let e of (r('servidumbre').length &&
          i.push({
            id: 'servidumbre',
            nivel: 'info',
            titulo: 'Servidumbre',
            detalle:
              r('servidumbre')[0].resumen ||
              'Un derecho de paso, luces o similar a favor de otro. Pregunta c\xf3mo te afecta.',
          }),
        r('afeccion_fiscal').length &&
          i.push({
            id: 'afeccion',
            nivel: 'info',
            titulo: 'Afecci\xf3n fiscal',
            detalle:
              'Nota habitual: el piso responde de impuestos de la compra anterior durante 5 a\xf1os. Normalmente ya est\xe1n pagados.',
          }),
        r('otra').slice(0, 3)))
          i.push({
            id: `otra-${i.length}`,
            nivel: 'ambar',
            titulo: 'Otra anotaci\xf3n',
            detalle: e.resumen || 'Pregunta al notario qu\xe9 significa antes de firmar.',
          });
        (e.cargas.length ||
          i.push({
            id: 'libre',
            nivel: 'ok',
            titulo: 'Libre de cargas',
            detalle: 'La nota no muestra cargas. Pide otra actualizada justo antes de firmar.',
          }),
          e.titulares &&
            e.titulares > 1 &&
            i.push({
              id: 'titulares',
              nivel: 'info',
              titulo: `${e.titulares} titulares`,
              detalle:
                'Todos tienen que firmar las arras y la venta (o dar poder). Si falta uno, no hay venta.',
            }),
          e.fecha &&
            (o.getTime() - new Date(e.fecha).getTime()) / 864e5 > 90 &&
            i.push({
              id: 'antigua',
              nivel: 'info',
              titulo: 'Nota de hace m\xe1s de 3 meses',
              detalle: 'Las cargas pueden haber cambiado. Pide una nueva antes de firmar arras.',
            }));
        let s = { rojo: 0, ambar: 1, info: 2, ok: 3 };
        return i.sort((e, a) => s[e.nivel] - s[a.nivel]);
      }
    },
    8131: (e, a, o) => {
      o.d(a, { B3: () => d, I6: () => u, Qq: () => i, UT: () => n, Z9: () => s });
      let i = { plano: 0.02, terminada: 0.04 },
        n = 0.01,
        r = {
          madrid: 0.0075,
          andalucia: 0.012,
          asturias: 0.012,
          aragon: 0.015,
          'castilla-la-mancha': 0.015,
          cataluna: 0.015,
          galicia: 0.015,
          valenciana: 0.014,
          navarra: 0.005,
          'pais-vasco': 0.005,
        },
        t = new Set(['canarias', 'ceuta', 'melilla']);
      function s(e, a, o = !1) {
        let i = !!(e && t.has(e)),
          n = o && !i ? 0.04 : 0.1,
          l = (e ? r[e] : void 0) ?? 0.015;
        return {
          iva: a * n,
          tipoIva: n,
          ajd: a * l,
          tipoAjd: l,
          nombreIva: 'canarias' === e ? 'IGIC' : 'ceuta' === e || 'melilla' === e ? 'IPSI' : 'IVA',
          confirmado: !!(e && r[e] && !i),
        };
      }
      let l =
          /\bobra nueva\b|\bvivienda(?:s)? (?:de )?(?:nueva construcci[oó]n|nuevas?)\b|\bpromoci[oó]n (?:de )?(?:obra nueva|viviendas)\b|\bsobre plano\b|\ben construcci[oó]n\b|\bentrega (?:prevista|estimada)\b|\bprimera (?:transmisi[oó]n|entrega)\b|\bnueva construcci[oó]n\b/i,
        c =
          /\bsobre plano\b|\ben construcci[oó]n\b|\bentrega (?:prevista|estimada)\b|\bfase de (?:obra|construcci[oó]n)\b/i;
      function u(e, a, o = new Date().getFullYear()) {
        let i = e.normalize('NFC');
        return l.test(i) || (null !== a && a >= o)
          ? { obraNueva: !0, fase: c.test(i) || (null !== a && a > o) ? 'plano' : 'terminada' }
          : { obraNueva: !1, fase: null };
      }
      let d = (e) => e.fase ?? 'terminada';
    },
    9463: (e, a, o) => {
      o.d(a, {
        $3: () => t,
        BI: () => $,
        By: () => C,
        KK: () => I,
        SE: () => c,
        XD: () => d,
        b6: () => x,
        dj: () => N,
        e_: () => E,
        f$: () => z,
        p0: () => g,
        qs: () => b,
        qz: () => y,
        sZ: () => h,
        t6: () => M,
        v8: () => j,
        vl: () => l,
        zF: () => f,
      });
      var i = o(3417),
        n = o(3174),
        r = o(7481);
      let t = 5,
        s = 'pl_pisos',
        l = 'pl-pisos',
        c = [
          { id: 'interesa', t: 'Me interesa' },
          { id: 'visitar', t: 'Visita pedida' },
          { id: 'visitado', t: 'Visitado' },
          { id: 'ofertado', t: 'Oferta hecha' },
          { id: 'cerrado', t: 'Precio cerrado' },
          { id: 'descartado', t: 'Descartado' },
        ];
      const standardStatuses = c.slice();
      window.PISITO_SET_STATUSES = (items) => {
        c.splice(
          0,
          c.length,
          ...standardStatuses,
          ...items.map((item) => ({ id: item.id, t: item.label })),
        );
        window.dispatchEvent(new Event(l));
      };
      window.PISITO_SET_STATUSES(window.PISITO_STATUS_ITEMS || []);
      function u() {
        try {
          return 'undefined' == typeof localStorage ? null : localStorage;
        } catch {
          return null;
        }
      }
      function d(e) {
        return [e.precio, e.m2, e.anio, e.planta, e.municipio ?? '', e.ccaa ?? ''].join('|');
      }
      function p(e) {
        let a = [
          e.habitaciones ? `${e.habitaciones} hab.` : null,
          e.m2 ? `${e.m2} m\xb2` : null,
          e.zona &&
          e.municipio &&
          (0, n.m)(e.zona.toLowerCase()).includes((0, n.m)(e.municipio.toLowerCase()))
            ? e.zona
            : [e.zona, e.municipio].filter(Boolean).join(', ') || null,
        ].filter(Boolean);
        return a.length ? `Piso \xb7 ${a.join(' \xb7 ')}` : 'Piso sin ubicaci\xf3n';
      }
      let m = (e) =>
        e
          ? (0, n.m)(e.toLowerCase())
              .replace(/[^a-z0-9ñ ]/g, ' ')
              .replace(/\s+/g, ' ')
              .trim()
          : '';
      function f(e, a, o) {
        let i = m(e.zona);
        if (!i || !e.municipio) return [];
        let n = m(e.municipio);
        return a
          .filter(
            (a) =>
              a.clave !== o &&
              m(a.piso.municipio) === n &&
              m(a.piso.zona) === i &&
              !!a.piso.obraNueva == !!e.obraNueva &&
              a.piso.precio &&
              a.piso.m2,
          )
          .map((e) => e.piso.precio / e.piso.m2);
      }
      function b(e, a) {
        return e.piso.precio
          ? (0, i.D0)({ ...e.piso, precio: e.piso.precio }, e.comprador, {
              visita: e.visita,
              comparables: f(e.piso, a ?? g(), d(e.piso)),
            })
          : null;
      }
      function g(e = u()) {
        if (!e) return [];
        try {
          let a = JSON.parse(e.getItem(s) ?? '[]');
          return Array.isArray(a) ? a.filter((e) => e && e.id && e.piso && e.comprador) : [];
        } catch {
          return [];
        }
      }
      function v(e, a) {
        if (!a) return !1;
        try {
          return (
            a.setItem(s, JSON.stringify(e.slice(0, 50))),
            window.dispatchEvent(new Event(l)),
            !0
          );
        } catch {
          return !1;
        }
      }
      function h(e, a, o = u()) {
        let i = g(o),
          n = b(e, i);
        if (!n) return null;
        let r = d(e.piso),
          t = i.find((e) => (a && e.id === a) || e.clave === r),
          s = {
            ...(t
              ? {
                  estado: t.estado,
                  nombre: t.nombre,
                  notas: t.notas,
                  visita: t.visita,
                  url: t.url,
                  negociacion: t.negociacion,
                }
              : {}),
            ...e,
            piso: {
              ...e.piso,
              garaje: e.piso.garaje ?? t?.piso?.garaje ?? null,
              foto: e.piso.foto || t?.piso?.foto || null,
            },
            id: t?.id ?? a ?? Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
            clave: r,
            fecha: new Date().toISOString(),
            titulo: p(e.piso),
            veredicto: n.veredicto,
            precio: n.precio,
          },
          l = i.filter((e) => e.id !== s.id);
        return v([s, ...l], o) ? s.id : null;
      }
      function y(e, a, o = u()) {
        let i = g(o),
          n = i.findIndex((a) => a.id === e);
        return !(n < 0) && ((i[n] = { ...i[n], ...a }), v(i, o));
      }
      function j(e, a, o = u()) {
        let i = g(o),
          n = i.findIndex((a) => a.id === e);
        if (n < 0) return !1;
        let r = { ...i[n].piso, ...a },
          t = b({ ...i[n], piso: r }, i);
        return (
          (i[n] = { ...i[n], piso: r, titulo: p(r), ...(t ? { veredicto: t.veredicto } : {}) }),
          v(i, o)
        );
      }
      function x(e, a, o = u()) {
        let i = g(o),
          n = i.findIndex((a) => a.id === e);
        if (n < 0) return !1;
        let r = { ...i[n].comprador, ...a },
          t = b({ ...i[n], comprador: r }, i);
        return (
          (i[n] = { ...i[n], comprador: r, ...(t ? { veredicto: t.veredicto } : {}) }),
          v(i, o)
        );
      }
      function $(e, a) {
        let o = m(a);
        return o
          ? e.filter((e) =>
              m(
                [e.nombre, e.piso.zona, e.piso.municipio, e.titulo, e.notas, String(e.precio)]
                  .filter(Boolean)
                  .join(' '),
              ).includes(o),
            )
          : e;
      }
      let q = new Set(['listo', 'instalaciones', 'integral', 'ruina']);
      function M(e, a = u()) {
        let o = d(e);
        return g(a).find((e) => e.clave === o) ?? null;
      }
      function E(e, a = u()) {
        v(
          g(a).filter((a) => a.id !== e),
          a,
        );
      }
      function P(e) {
        return {
          ahorro: null,
          ingresosNetos: null,
          tipoInteres: e.tipoInteres,
          zonaM2: e.zonaM2,
          financiacion: e.financiacion ?? null,
        };
      }
      function z(e) {
        let a = JSON.stringify({ piso: { ...e.piso, foto: void 0 }, comprador: P(e.comprador) }),
          o = new TextEncoder().encode(a),
          i = '';
        return (
          o.forEach((e) => (i += String.fromCharCode(e))),
          btoa(i).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
        );
      }
      function I(e, a) {
        try {
          let o = atob(e.replace(/-/g, '+').replace(/_/g, '/')),
            i = JSON.parse(new TextDecoder().decode(Uint8Array.from(o, (e) => e.charCodeAt(0))));
          if (!i?.piso || !i?.comprador) return null;
          let n = Number(i.comprador.tipoInteres),
            t = Number(i.comprador.zonaM2);
          return {
            piso: {
              ...a,
              ...i.piso,
              ...(function (e) {
                var a;
                let o = {};
                if (e.arreglos && 'object' == typeof e.arreglos)
                  for (let a of [
                    'reforma',
                    'instalaciones',
                    'ventanas',
                    'humedades',
                    'estructura',
                  ]) {
                    let i = Number(e.arreglos[a]);
                    null != e.arreglos[a] &&
                      Number.isFinite(i) &&
                      i >= 0 &&
                      i <= 2e6 &&
                      (o[a] = Math.round(i));
                  }
                let i = e.catastro,
                  n =
                    i &&
                    'object' == typeof i &&
                    'string' == typeof i.rc &&
                    /^[0-9A-Z]{20}$/.test(i.rc)
                      ? i.rc
                      : null,
                  r = (e, a, o) =>
                    'number' == typeof e && e >= a && e <= o ? Math.round(e) : null,
                  t = (e, a) =>
                    ('string' == typeof e && e.replace(/[<>]/g, '').slice(0, a)) || null;
                return {
                  catastro:
                    n && i
                      ? {
                          rc: n,
                          m2: r(i.m2, 10, 1e4),
                          anio: r(i.anio, 1700, 2100),
                          uso: t(i.uso, 40),
                          direccion: t(i.direccion, 140),
                        }
                      : null,
                  obraNueva: !0 === e.obraNueva,
                  fase: 'plano' === e.fase || 'terminada' === e.fase ? e.fase : null,
                  zona:
                    ('string' == typeof e.zona &&
                      e.zona.replace(/[<>]/g, '').trim().slice(0, 80)) ||
                    null,
                  foto:
                    'string' != typeof (a = e.foto)
                      ? null
                      : /^https:\/\/[^\s"'<>]{8,600}$/.test(a) ||
                          (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a) &&
                            a.length <= 4e4)
                        ? a
                        : null,
                  obra: 'string' == typeof e.obra && q.has(e.obra) ? e.obra : null,
                  arreglos: o,
                };
              })(i.piso),
              foto: null,
              nota:
                i.piso.nota && 'object' == typeof i.piso.nota
                  ? (0, r.Hs)({ ...i.piso.nota, esNotaSimple: !0 }).nota
                  : null,
            },
            comprador: P({
              ahorro: null,
              tipoInteres: Number.isFinite(n) && n >= 0 && n < 0.2 ? n : 0.03,
              zonaM2: null != i.comprador.zonaM2 && Number.isFinite(t) && t > 0 ? t : null,
              financiacion:
                [0, 0.7, 0.8, 0.9, 1].includes(Number(i.comprador.financiacion)) &&
                null != i.comprador.financiacion
                  ? Number(i.comprador.financiacion)
                  : null,
            }),
          };
        } catch {
          return null;
        }
      }
      let N = (e) => `/analizar?d=${z(e)}`,
        C = (e) => {
          try {
            return new Date(e).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
          } catch {
            return '';
          }
        };
    },
  },
]);
