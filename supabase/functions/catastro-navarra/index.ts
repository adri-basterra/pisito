// Public, non-protected data from Navarra's Registro de la Riqueza Territorial.
// The response intentionally excludes ownership and cadastral valuation.
const ORIGIN = 'https://catastro.navarra.es';
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function reply(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}

function plain(value) {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function official(path, options = {}) {
  const response = await fetch(`${ORIGIN}${path}`, {
    ...options,
    signal: AbortSignal.timeout(12000),
    headers: { Accept: 'text/html', ...options.headers },
  });
  if (!response.ok) throw new Error(`El Catastro de Navarra respondió ${response.status}.`);
  return response.text();
}

function parseLocation(html, rc) {
  if (!html.includes(rc)) throw new Error('No consta esa referencia en el Catastro de Navarra.');
  const matches = [
    ...html.matchAll(/catastro\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,/g),
  ];
  if (matches.length !== 1)
    throw new Error('La referencia contiene varias unidades; consulta la cédula oficial.');
  const [, municipio, poligono, parcela, subarea, unidad] = matches[0];
  const address = html.match(/class="direccion"[^>]*>([\s\S]*?)<\/td>/i)?.[1];
  return {
    municipio,
    poligono,
    parcela,
    subarea,
    unidad,
    direccion: address ? plain(address.split(/<br\s*\/?>/i)[0]) : null,
  };
}

function parseUnit(html, rc) {
  const start = html.indexOf(`class="bi">${rc}`);
  if (start < 0) throw new Error('No se encontró la unidad inmobiliaria.');
  const row = html.slice(start, html.indexOf('</tr>', start));
  const use = row.match(/class="uso"[^>]*>([\s\S]*?)<\/td>/i)?.[1];
  const area = row.match(/class="superficie"[^>]*>([\s\S]*?)<\/td>/i)?.[1];
  const m2 = Number(
    plain(area || '')
      .replace(/\./g, '')
      .replace(',', '.'),
  );
  if (!Number.isFinite(m2) || m2 <= 0 || !use)
    throw new Error('La ficha no contiene superficie y uso verificables.');
  return { m2, uso: plain(use) };
}

function hiddenFields(html) {
  const fields = new URLSearchParams();
  for (const match of html.matchAll(
    /<input\s+type="hidden"\s+name="([^"]+)"\s+value="([^"]*)"/gi,
  )) {
    fields.set(match[1], plain(match[2]));
  }
  return fields;
}

function parseYear(html) {
  const match = html.match(/<th[^>]*>Año de construcción<\/th>\s*<td[^>]*>(\d{4})<\/td>/i);
  const year = Number(match?.[1]);
  return year >= 1800 && year <= new Date().getFullYear() + 1 ? year : null;
}

async function lookup(rc) {
  const locationHtml = await official(
    `/alfanum/bienInmueble.aspx?BIENINMUEBLE=${encodeURIComponent(rc)}&lang=es`,
  );
  const location = parseLocation(locationHtml, rc);
  const fields = new URLSearchParams({
    lang: 'es',
    C: location.municipio,
    PO: location.poligono,
    PA: location.parcela,
    S: location.subarea,
    U: location.unidad,
  });
  const unitHtml = await official(`/ref_catastral/unidades.aspx?${fields}`);
  const unit = parseUnit(unitHtml, rc);
  const form = new URLSearchParams({
    MUNICIPIO: '',
    CODIGO_MUNICIPIO: location.municipio,
    POLIGONO: location.poligono,
    PARCELA: location.parcela,
    SUBAREA: location.subarea,
    UU: location.unidad,
    TIPO: '1',
    TODASSUBA: 'false',
    TODASUU: 'true',
  });
  const valuationHtml = await official('/valoracion/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  const valuationFields = hiddenFields(valuationHtml);
  if (!valuationFields.has('CODMUN') || !valuationFields.has('PAR'))
    throw new Error('La ficha oficial no incluye el año de construcción.');
  valuationFields.set('VDEC', '4');
  valuationFields.set('SEMANHO', '');
  const detailHtml = await official(`/valoracion/urbana.aspx?${valuationFields}`);
  const year = parseYear(detailHtml);
  return {
    rc,
    origen: 'Navarra',
    m2: unit.m2,
    anio: year,
    uso: unit.uso,
    direccion: location.direccion,
    fuente: 'Registro de la Riqueza Territorial de Navarra',
    tipoSuperficie: 'principal',
  };
}

async function isAdmin(request) {
  const authorization = request.headers.get('authorization');
  const apiKey = request.headers.get('apikey');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  if (!authorization?.startsWith('Bearer ') || !apiKey || !supabaseUrl) return false;
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/is_admin`, {
    method: 'POST',
    headers: {
      apikey: apiKey,
      authorization,
      'Content-Type': 'application/json',
    },
    body: '{}',
    signal: AbortSignal.timeout(6000),
  });
  return response.ok && (await response.json()) === true;
}

if (typeof Deno !== 'undefined') {
  Deno.serve(async (request) => {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return reply({ error: 'Método no permitido.' }, 405);
    try {
      if (!(await isAdmin(request))) return reply({ error: 'Acceso no autorizado.' }, 403);
      const { rc } = await request.json();
      const reference = String(rc || '')
        .toUpperCase()
        .replace(/[\s.-]/g, '');
      if (!/^31\d{16}[A-Z]{2}$/.test(reference))
        return reply({ error: 'Referencia de Navarra no válida.' }, 400);
      return reply({ catastro: await lookup(reference) });
    } catch (error) {
      return reply({ error: error.message || 'No se pudo consultar el Catastro de Navarra.' }, 502);
    }
  });
}

export { hiddenFields, isAdmin, lookup, parseLocation, parseUnit, parseYear };
