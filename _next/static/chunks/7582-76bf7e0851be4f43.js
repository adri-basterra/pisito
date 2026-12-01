'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7582],
  {
    7582: (a, e, o) => {
      o.d(e, {
        F7: () => q,
        NQ: () => i,
        QK: () => h,
        RL: () => d,
        Up: () => j,
        V0: () => N,
        VI: () => l,
        Y8: () => p,
        eG: () => s,
        gq: () => c,
        gy: () => b,
        iE: () => m,
        kx: () => r,
        mY: () => w,
        tR: () => y,
        yq: () => u,
        zX: () => n,
      });
      var t = o(9646);
      let i = 0.8,
        r = 0.3,
        n = 0.35,
        s = 0.4,
        l = 0.0363,
        d = 6,
        u = 3,
        c = 12,
        m = 75;
      function p(a) {
        return a > 0 ? m + (0.004 * a) / 12 : 0;
      }
      function h(a) {
        return 1200 + 0.0033 * a;
      }
      function b(a, e, o) {
        let t = 12 * o,
          i = e / 12;
        return a <= 0 ? 0 : 0 === i ? a / t : (a * i) / (1 - Math.pow(1 + i, -t));
      }
      function f(a, e, o) {
        let t = 12 * o,
          i = e / 12;
        return a <= 0 ? 0 : 0 === i ? a * t : (a * (1 - Math.pow(1 + i, -t))) / i;
      }
      function v(a, e, o) {
        let t = e * a.ingresosNetos - a.otrasDeudas,
          i = s * a.ingresosNetos - a.otrasDeudas - p(o);
        return { cuota: Math.max(0, Math.min(t, i)), tope40: i < t };
      }
      function g(a, e, o, t, r) {
        let n = (n) => {
          var s, d;
          return (
            n + ((s = t(n)), (d = a.conAgencia), n * s + h(n) + (d ? n * l : 0)) <=
            r + Math.min(i * n, f(v(a, e, n).cuota, a.tipoInteres, o))
          );
        };
        if (r <= 1200 || !n(1e3)) return { precio: 0, limitante: 'ahorro', tope40: !1 };
        let s = 1e3,
          d = 2e7;
        for (let a = 0; a < 60 && d - s > 1; a++) {
          let a = (s + d) / 2;
          n(a) ? (s = a) : (d = a);
        }
        let u = f(v(a, e, s).cuota, a.tipoInteres, o) < i * s;
        return { precio: s, limitante: u ? 'ingresos' : 'ahorro', tope40: v(a, e, s).tope40 };
      }
      function M(a, e, o, t, r = e.ahorro) {
        let n = a * t,
          s = h(a),
          d = e.conAgencia ? a * l : 0,
          u = n + s + d,
          c = Math.max(0, Math.min(i * a, a + u - r)),
          m = a - c + u,
          f = b(c, e.tipoInteres, o),
          v = p(a),
          g = e.ingresosNetos;
        return {
          precio: a,
          entrada: a - c,
          itp: n,
          gastos: s,
          agencia: d,
          ahorroNecesario: m,
          hipoteca: c,
          cuota: f,
          esfuerzo: g > 0 ? (f + e.otrasDeudas) / g : 0,
          costesFijos: v,
          esfuerzoTotal: g > 0 ? (f + e.otrasDeudas + v) / g : 0,
          costeTotal: a + u,
        };
      }
      let y = (a) => Math.max(0, 1e3 * Math.floor(a / 1e3)),
        x = (a) =>
          new Intl.NumberFormat('es-ES', {
            maximumFractionDigits: 0,
            useGrouping: 'always',
          }).format(Math.round(a)) + ' €';
      function N(a) {
        var e;
        let o = (e) => (0, t.g6)(a.ccaa, e, a.perfil, { ingresosNetosMes: a.ingresosNetos }),
          i = (a) => o(a).tipo,
          l = Math.max(5, Math.min(30, 75 - a.edad)),
          p = Math.max(u, Math.min(c, Math.round(a.mesesColchon ?? d))),
          h = Math.min(a.ahorro, p * a.ingresosNetos),
          b = Math.max(0, a.ahorro - h),
          f = g(a, r, l, i, b),
          v = y(g(a, n, l, i, b).precio),
          N = Math.min(y(f.precio), v),
          q = o(N),
          C = q.tipo,
          j = M(N, a, l, C, b),
          w = M(v, a, l, i(v), b),
          D = Math.max(0, a.ahorro - j.ahorroNecesario),
          I =
            'ahorro' === f.limitante
              ? `Lo marca tu ahorro: tras reservar ${x(h)} de colch\xf3n, te quedan ${x(b)} para la entrada del 20%, el ITP y los gastos.`
              : f.tope40
                ? `Lo marca tu sueldo: cuota, deudas y gastos fijos del piso (${x(j.costesFijos)}/mes) no deben pasar del 40% de lo que ingresas.`
                : `Lo marca tu sueldo: una cuota de ${x(j.cuota)}/mes (30% de tus ingresos) da para una hipoteca de ${x(j.hipoteca)}.`,
          k = [
            `Guarda siempre tu colch\xf3n: ${x(h)} (${p} meses de ingresos) para imprevistos, derramas o perder el trabajo. No lo uses para la entrada.`,
            `Entre cuota, otras deudas y gastos fijos del piso, no destines m\xe1s del 40% de lo que ingresas. Con este precio estar\xedas en el ${Math.round(100 * j.esfuerzoTotal)}%.`,
          ];
        v > N &&
          k.push(
            `El m\xe1ximo de ${x(v)} lleva la cuota al ${Math.round(100 * w.esfuerzo)}%: es lo que podr\xeda aceptar un banco, no lo que te recomendamos.`,
          );
        let $ = {
          plazo: l,
          tipoItp: C,
          itp: q,
          mesesColchon: p,
          colchon: h,
          ahorroDisponible: b,
          precioRecomendado: N,
          precioMaximo: v,
          precioComodo: N,
          limitante: f.limitante,
          tope40: f.tope40,
          colchonRestante: D,
          semaforo: (e = j.esfuerzo) <= r + 1e-9 ? 'verde' : e <= n + 1e-9 ? 'ambar' : 'rojo',
          explicacion: I,
          avisos: k,
          desglose: j,
          desgloseMaximo: w,
        };
        return n * a.ingresosNetos - a.otrasDeudas <= 0 ||
          s * a.ingresosNetos - a.otrasDeudas - m <= 0
          ? {
              ...$,
              ok: !1,
              motivo:
                'Con estos ingresos y deudas, una hipoteca hoy te dejar\xeda sin margen y un banco no te la conceder\xeda.',
            }
          : a.edad >= 70
            ? { ...$, ok: !1, motivo: 'Por edad, el plazo de hipoteca ser\xeda demasiado corto.' }
            : N <= 0
              ? {
                  ...$,
                  ok: !1,
                  motivo: `Primero completa tu colch\xf3n: te recomendamos reservar ${x(p * a.ingresosNetos)} (${p} meses de ingresos) y, aparte, ahorrar para la entrada del 20% y los impuestos.`,
                }
              : { ...$, ok: !0 };
      }
      function q(a, e, o = {}) {
        let t = N({ ...a, ccaa: o.ccaa || a.ccaa, conAgencia: o.conAgencia ?? a.conAgencia }),
          i = !t.ok || e > t.precioMaximo ? 'rojo' : e > t.precioRecomendado ? 'ambar' : 'verde',
          r = 'verde' === i || !t.ok || t.precioRecomendado <= 0 ? null : t.precioRecomendado;
        return {
          semaforo: i,
          precio: e,
          precioRecomendado: t.ok ? t.precioRecomendado : 0,
          precioMaximo: t.ok ? t.precioMaximo : 0,
          ofrecer: r,
          rebaja: r ? (e - r) / e : 0,
          ok: t.ok,
        };
      }
      let C = 'pl_presupuesto';
      function j(a = 'undefined' == typeof localStorage ? null : localStorage) {
        try {
          let e = JSON.parse(a?.getItem(C) ?? 'null');
          if (!e || 'object' != typeof e) return null;
          return ['ahorro', 'ingresosNetos', 'otrasDeudas', 'edad', 'tipoInteres'].every(
            (a) => 'number' == typeof e[a] && Number.isFinite(e[a]),
          ) &&
            e.ingresosNetos > 0 &&
            'string' == typeof e.ccaa
            ? e
            : null;
        } catch {
          return null;
        }
      }
      function w(a, e = 'undefined' == typeof localStorage ? null : localStorage) {
        try {
          e?.setItem(C, JSON.stringify(a));
        } catch {}
      }
    },
    9646: (a, e, o) => {
      o.d(e, { Jn: () => n, Th: () => d, VG: () => r, g6: () => l });
      let t = '2026-11-02',
        i = { reducciones: [], pendiente: !0 },
        r = [
          {
            id: 'andalucia',
            nombre: 'Andaluc\xeda',
            itp: 0.07,
            fuente: {
              norma: 'Ley 5/2021 de Tributos Cedidos de Andaluc\xeda, art. 43',
              url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2021-17915',
              consolidado: '2025-12-31',
              comprobado: t,
            },
            reducciones: [
              {
                caso: 'joven',
                tramos: [{ hasta: 15e4, tipo: 0.035 }],
                requisitos:
                  'Menor de 35 a\xf1os, vivienda habitual y valor de hasta 150.000 €. En pareja, basta con que lo cumpla uno.',
                articulo: 'art. 43.1.b',
              },
              {
                caso: 'familiaNumerosa',
                tramos: [{ hasta: 25e4, tipo: 0.035 }],
                requisitos:
                  'Familia numerosa, vivienda habitual de la familia y valor de hasta 250.000 €.',
                articulo: 'art. 43.1.d',
              },
              {
                caso: 'discapacidad',
                tramos: [{ hasta: 25e4, tipo: 0.035 }],
                requisitos:
                  'T\xfa o alguien de tu n\xfacleo familiar con discapacidad, vivienda habitual y valor de hasta 250.000 €.',
                articulo: 'art. 43.1.c',
              },
            ],
            pendiente: !1,
          },
          { id: 'aragon', nombre: 'Arag\xf3n', itp: 0.08, ...i },
          { id: 'asturias', nombre: 'Asturias', itp: 0.08, ...i },
          { id: 'baleares', nombre: 'Illes Balears', itp: 0.08, ...i },
          { id: 'canarias', nombre: 'Canarias', itp: 0.065, ...i },
          { id: 'cantabria', nombre: 'Cantabria', itp: 0.09, ...i },
          { id: 'castilla-la-mancha', nombre: 'Castilla-La Mancha', itp: 0.09, ...i },
          { id: 'castilla-y-leon', nombre: 'Castilla y Le\xf3n', itp: 0.08, ...i },
          {
            id: 'cataluna',
            nombre: 'Catalu\xf1a',
            itp: 0.1,
            fuente: {
              norma:
                'Decreto Legislativo 1/2024, libro sexto del C\xf3digo tributario de Catalu\xf1a, arts. 641-1 a 641-5',
              url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2024-6951',
              consolidado: '2026-05-22',
              comprobado: t,
            },
            reducciones: [
              {
                caso: 'joven',
                tramos: [{ hasta: null, tipo: 0.05 }],
                rentaMax: 36e3,
                requisitos:
                  '35 a\xf1os o menos y vivienda habitual. Base imponible del IRPF (general + ahorro − m\xednimos) ≤ 36.000 € en tu \xfaltima declaraci\xf3n.',
                articulo: 'art. 641-5',
              },
              {
                caso: 'familiaNumerosa',
                tramos: [{ hasta: null, tipo: 0.05 }],
                rentaMax: 36e3,
                requisitos:
                  'Familia numerosa (o monoparental) y vivienda habitual. Bases del IRPF de la familia ≤ 36.000 € (+14.000 € por cada hijo de m\xe1s).',
                articulo: 'arts. 641-2 y 641-3',
              },
              {
                caso: 'discapacidad',
                tramos: [{ hasta: null, tipo: 0.05 }],
                rentaMax: 36e3,
                requisitos:
                  'Discapacidad ≥ 65% (t\xfa o tu unidad familiar) y vivienda habitual. Bases del IRPF de la unidad familiar ≤ 36.000 €.',
                articulo: 'art. 641-4',
              },
              {
                caso: 'vpo',
                tramos: [{ hasta: null, tipo: 0.07 }],
                requisitos: 'Vivienda con protecci\xf3n oficial: 7%.',
                articulo: 'art. 641-1.2',
              },
            ],
            pendiente: !1,
          },
          {
            id: 'valenciana',
            nombre: 'Comunitat Valenciana',
            itp: 0.09,
            fuente: {
              norma:
                'Ley 13/1997 de la Generalitat Valenciana, art. 13 (l\xedmites de renta: art. 4.Cuatro)',
              url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1998-8202',
              consolidado: '2026-08-10',
              comprobado: t,
            },
            reducciones: [
              {
                caso: 'joven',
                tramos: [
                  { hasta: 18e4, tipo: 0.06 },
                  { hasta: null, tipo: 0.08 },
                ],
                rentaMax: 47e3,
                requisitos:
                  'Menor de 35 a\xf1os y primera vivienda habitual. 6% hasta 180.000 €, 8% por encima. Base liquidable del IRPF ≤ 30.000 € (47.000 € en conjunta). Solo por la parte que compre quien cumple.',
                articulo: 'art. 13.Dos.2 y Tres.1',
              },
              {
                caso: 'familiaNumerosa',
                tramos: [
                  { hasta: 18e4, tipo: 0.03 },
                  { hasta: null, tipo: 0.04 },
                ],
                rentaMax: 47e3,
                requisitos:
                  'Familia numerosa o monoparental y vivienda habitual. 3% hasta 180.000 €, 4% por encima. Base liquidable ≤ 30.000 € (47.000 € en conjunta; m\xe1s en categor\xeda especial).',
                articulo: 'art. 13.Cuatro y Cinco',
              },
              {
                caso: 'discapacidad',
                tramos: [
                  { hasta: 18e4, tipo: 0.03 },
                  { hasta: null, tipo: 0.04 },
                ],
                requisitos:
                  'Discapacidad ≥ 65% (o intelectual ≥ 33%) y vivienda habitual. 3% hasta 180.000 €, 4% por encima, por la parte que compre esa persona.',
                articulo: 'art. 13.Cuatro y Cinco',
              },
              {
                caso: 'vpo',
                tramos: [
                  { hasta: 18e4, tipo: 0.06 },
                  { hasta: null, tipo: 0.08 },
                ],
                requisitos:
                  'VPO de r\xe9gimen general y primera vivienda habitual. 6% hasta 180.000 €, 8% por encima.',
                articulo: 'art. 13.Dos.1 y Tres.2',
              },
            ],
            pendiente: !1,
          },
          { id: 'extremadura', nombre: 'Extremadura', itp: 0.08, ...i },
          { id: 'galicia', nombre: 'Galicia', itp: 0.08, ...i },
          {
            id: 'madrid',
            nombre: 'Comunidad de Madrid',
            itp: 0.06,
            fuente: {
              norma: 'Decreto Legislativo 1/2010 de la Comunidad de Madrid, arts. 28, 29 y 30 bis',
              url: 'https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068',
              consolidado: '2026-07-10',
              comprobado: t,
            },
            reducciones: [
              {
                caso: 'joven',
                tramos: [{ hasta: 25e4, tipo: 0.054 }],
                requisitos:
                  'Vivienda habitual de hasta 250.000 €: bonificaci\xf3n del 10% de la cuota (queda en el 5,4%). No es solo para j\xf3venes. Si es un municipio de menos de 2.500 habitantes y tienes menos de 35, la bonificaci\xf3n es del 100%.',
                articulo: 'art. 30 bis',
              },
              {
                caso: 'familiaNumerosa',
                tramos: [{ hasta: null, tipo: 0.04 }],
                requisitos:
                  'Titular de familia numerosa y vivienda habitual. Si ten\xedas otra vivienda habitual, venderla en 2 a\xf1os antes o despu\xe9s. Incompatible con la bonificaci\xf3n del 10%.',
                articulo: 'art. 29',
              },
            ],
            pendiente: !1,
          },
          { id: 'murcia', nombre: 'Regi\xf3n de Murcia', itp: 0.0775, ...i },
          { id: 'navarra', nombre: 'Navarra', itp: 0.06, ...i },
          { id: 'pais-vasco', nombre: 'Pa\xeds Vasco', itp: 0.04, ...i },
          { id: 'la-rioja', nombre: 'La Rioja', itp: 0.07, ...i },
          { id: 'ceuta', nombre: 'Ceuta', itp: 0.03, ...i },
          { id: 'melilla', nombre: 'Melilla', itp: 0.03, ...i },
        ];
      function n(a) {
        return r.find((e) => e.id === a);
      }
      let s = (a) =>
        new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: 'always' }).format(
          a,
        ) + ' €';
      function l(a, e, o, t = {}) {
        let i = n(a ?? ''),
          r = i?.itp ?? 0.08,
          d = {
            tipo: r,
            general: r,
            reduccion: null,
            descartada: null,
            fuente: i?.fuente ?? null,
            pendiente: i?.pendiente ?? !0,
          };
        if (!i || !o) return d;
        let u = [];
        (o.menor35 && u.push('joven'),
          o.familiaNumerosa && u.push('familiaNumerosa'),
          o.discapacidad && u.push('discapacidad'),
          t.vpo && u.push('vpo'));
        let c = null,
          m = null;
        for (let a of i.reducciones.filter((a) => u.includes(a.caso))) {
          let o = (function (a, e) {
            let o = a.tramos.find((a) => null === a.hasta || e <= a.hasta);
            return o ? o.tipo : null;
          })(a, e);
          if (null === o) {
            let e = a.tramos[a.tramos.length - 1].hasta ?? 0;
            m ??= {
              reduccion: a,
              motivo: `El precio pasa de ${s(e)}, el l\xedmite para el tipo reducido.`,
            };
            continue;
          }
          let i = (t.ingresosNetosMes ?? 0) * 12;
          if (a.rentaMax && i > a.rentaMax) {
            m ??= {
              reduccion: a,
              motivo: `Con ${s(Math.round(i))} netos al a\xf1o, probablemente superas el l\xedmite de renta (${s(a.rentaMax)}).`,
            };
            continue;
          }
          o < r && (!c || o < c.tipo) && (c = { r: a, tipo: o });
        }
        return c
          ? { ...d, tipo: c.tipo, reduccion: c.r, descartada: null }
          : { ...d, descartada: m };
      }
      function d(a, e) {
        let o = n(a);
        return (
          !!o &&
          !!e &&
          o.reducciones.some(
            (a) =>
              ('joven' === a.caso && e.menor35) ||
              ('familiaNumerosa' === a.caso && e.familiaNumerosa) ||
              ('discapacidad' === a.caso && e.discapacidad),
          )
        );
      }
    },
  },
]);
