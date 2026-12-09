# Pisito

Acceso privado. El repositorio contiene solo la aplicación estática; los datos se guardan en Supabase con autenticación y políticas RLS.

Los JavaScript y CSS publicados están formateados. Las páginas HTML capturadas de Next.js conservan su estructura original para que React pueda hidratarlas sin alterar su contenido.

Para comprobar el formato: `npm ci && npm run format:check`.

## Estados de los pisos

La tabla `public.app_statuses` guarda los estados personalizados, su nombre y orden, separados de `app_state`. Antes de publicar esta versión, ejecutar [`supabase/app_statuses.sql`](supabase/app_statuses.sql) una vez en el editor SQL del proyecto Supabase. Las políticas RLS dejan consultar y modificar cada fila solo al administrador propietario. Si borras un estado con pisos, estos pasan a «Me interesa» antes de borrar la fila.

El filtro «Todos» incluye también los pisos descartados. Los estados integrados conservan su nombre y orden; «Gestionar estados» permite añadir, renombrar, ordenar y borrar los estados personalizados.

## Referencias catastrales de Navarra

La app acepta la referencia del bien inmueble de Navarra ([18 cifras y 2 letras, empezando por `31`](https://www.navarra.es/documents/48192/21996571/2.1%2BObtenci%C3%B3n%2Breferencia%2Bcatastral%2Bok.pdf/e02c3bb6-6c9c-c5c3-5e51-c9337eb8605c?t=1693206772797)). La función [`catastro-navarra`](supabase/functions/catastro-navarra/index.ts) consulta la ficha pública del Registro de la Riqueza Territorial, la unidad inmobiliaria y la ficha pública de valoración. Devuelve superficie principal, año de construcción, uso y dirección; no consulta titularidad ni valor catastral. Se despliega como Edge Function en Supabase con el nombre `catastro-navarra` y verificación de JWT activada.

La superficie principal navarra puede excluir zonas comunes. La aplicación la muestra, pero no reduce automáticamente la oferta por diferencias con los metros del anuncio. La referencia `310000000001991552SS` devolvió 91,14 m² principales, uso VIVIENDA y año 1971 en la consulta pública del 8 de diciembre de 2026.

## Análisis del anuncio y garaje

Las alertas legales se leen solo del anuncio, antes de los enlaces y servicios del portal. «Ocupado» exige una mención explícita de ocupación o venta sin posesión. Una vivienda alquilada con inquilinos se clasifica como alquiler, no como ocupación. Los textos publicitarios genéricos, como «Seguro Anti Okupas», no son indicios de la situación del piso.

El campo `piso.garaje` admite `true`, `false` o `null`. El análisis marca «sí» cuando el anuncio incluye claramente una plaza, «no» cuando excluye claramente el garaje y «sin confirmar» cuando falta evidencia o el garaje es opcional. Se muestra en la tarjeta y se puede corregir desde la ficha. Al volver a analizar un piso, un resultado sin confirmar conserva el dato previamente comprobado.

El 9 de diciembre de 2026 se revisaron los 28 pisos guardados. No se infiere «sin garaje» por la mera ausencia de mención. El anuncio de una ficha marcada erróneamente como ocupada indicaba alquiler con inquilinos.

## Sincronización y copias

Supabase es la fuente principal. Al cargar, la versión remota sustituye una copia local antigua. Si el navegador conserva más pisos que la nube, la sincronización se detiene y ofrece recuperar explícitamente esa copia. Una actualización concurrente también se detiene y muestra un aviso. Las fotos no se eliminan por una comparación automática con el estado; solo se borran al eliminar expresamente el piso.

La tabla [`app_state_history`](supabase/app_state_history.sql) conserva hasta 20 versiones anteriores del estado, solo visibles para el administrador. No incluye las fotos, que están en `app_photos`. Esta copia de seguridad se creó tras detectar una pérdida por sincronización el 9 de diciembre de 2026; no puede recuperar versiones anteriores a su instalación.
