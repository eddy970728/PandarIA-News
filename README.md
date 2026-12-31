# PandarIA News

Periódico personal, sin anuncios. Redacción: Claude (IA) · Revisión: LunaDoggyBru Studios.

## Cómo se actualiza
- `data/directo/general.json` y `data/directo/cuba.json`: se añade una entrada cada 2 horas.
- `data/ediciones/AAAA-MM-DD.json`: edición diaria a las 06:00 (Montevideo); se registra en `data/index.json`.
- `data/erratas.json`: correcciones.

## Reglas
- Cada nota lleva fuentes enlazadas, fecha y hora. Lo no verificado se marca como «sin confirmar».
- El humor es sátira original, sin citas inventadas de personas reales.
- El repositorio es público: nada de datos personales.

## Línea editorial
- Prioridad: Cuba, en su propio apartado y con su En directo.
- Todo lo demás va en Internacional, con preferencia por lo que interesa a cubanos que quieren una Cuba libre. Uruguay se trata como cualquier otro país.
- No se censura ningún medio cubano, independiente u oficial. Todo se verifica y se atribuye igual.

## Cinco pasadas en cada búsqueda
1. Agencias internacionales: Reuters, AP, AFP, EFE, Anadolu.
2. Medios internacionales: BBC, CNN, DW, France 24, Euronews, El País, La Jornada.
3. Medios cubanos independientes y locales: 14ymedio, Diario de Cuba, elTOQUE, CubaNet, CiberCuba, Periódico Cubano, Directorio Cubano.
4. Medios cubanos oficiales, nacionales y provinciales: Granma, Cubadebate, Prensa Latina, ¡ahora! (Holguín).
5. Contraste: origen de cada noticia, desmentidos, fecha real y Holguín.

## Barra de fiabilidad (campo `fiab`)
`{"nivel":1-5,"origenes":n,"motivo":"…","medios":[["Nombre","URL"]]}`
1 rumor en redes · 2 un solo origen anónimo o testimonios sin verificar · 3 un origen identificado · 4 fuente oficial o dos orígenes · 5 oficial y además verificación independiente.
Copiar una misma fuente no suma orígenes. Solo se listan medios realmente consultados.
