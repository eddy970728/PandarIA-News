# PandarIA News

Periódico personal, sin anuncios. Redacción: Claude (IA) · Revisión: LunaDoggyBru Studios.

## Cómo se actualiza
- `data/directo/general.json` y `data/directo/cuba.json`: se añade una entrada cada 2 horas.
- `data/ediciones/AAAA-MM-DD.json`: edición diaria a las 06:00 (Montevideo, 04:00 o 05:00 en Cuba según la época); se registra en `data/index.json`.
- `data/erratas.json`: correcciones.

## Reglas
- Cada nota lleva fuentes enlazadas, fecha y hora. Lo no verificado se marca como «sin confirmar».
- El humor es sátira original, sin citas inventadas de personas reales.
- El repositorio es público: nada de datos personales.

## Línea editorial
- El periódico es para cualquier cubano, viva donde viva: ninguna provincia, familia ni país de residencia recibe trato especial. Las horas de las noticias y de «En directo» van en hora de Cuba (America/Havana).
- Prioridad: Cuba, en su propio apartado y con su En directo.
- En la web, «En directo» tiene dos apartados: «Cuba Live» (data/directo/cuba.json, se abre primero) y «Mundo» (general.json).
- Todo lo demás va en Internacional, con preferencia por lo que interesa a cubanos que quieren una Cuba libre. Uruguay se trata como cualquier otro país.
- No se censura ningún medio cubano, independiente u oficial. Todo se verifica y se atribuye igual.

## Cinco pasadas en cada búsqueda
1. Agencias internacionales: Reuters, AP, AFP, EFE, Anadolu.
2. Medios internacionales: BBC, CNN, DW, France 24, Euronews, El País, La Jornada.
3. Medios cubanos independientes y locales: 14ymedio, Diario de Cuba, elTOQUE, CubaNet, CiberCuba, Periódico Cubano, Directorio Cubano.
4. Medios cubanos oficiales, nacionales y provinciales: Granma, Cubadebate, Prensa Latina, ¡ahora! y demás prensa provincial.
5. Contraste: origen de cada noticia, desmentidos, fecha real y lo que pase en cualquier provincia.

## Barra de fiabilidad (campo `fiab`)
`{"nivel":1-5,"origenes":n,"motivo":"…","medios":[["Nombre","URL"]]}`
1 rumor en redes · 2 un solo origen anónimo o testimonios sin verificar · 3 un origen identificado · 4 fuente oficial o dos orígenes · 5 oficial y además verificación independiente.
Copiar una misma fuente no suma orígenes. Solo se listan medios realmente consultados.

## Reflexiones
Cada edición trae 3 artículos largos (1.000–1.800 palabras) sobre la actualidad y la historia de Cuba, con temas distintos cada día.
- Texto en `data/reflexiones/AAAA-MM-DD-N.md` (subtítulos con `## `); ficha en `reflexiones` de la edición: `id, titulo, bajada, minutos, fuentes`.
- Son opinión y se rotulan así. Datos verificados y enlazados, sin citas inventadas, y se expone con respeto el argumento contrario.
- No repetir temas de días anteriores.

## José Martí
Campo `marti` de cada edición: `frase` (del día), `notas` (hechos o textos suyos ligados a la fecha y a la actualidad) y `frases` (unas 6); cada frase lleva `texto, fuente, relacion`.
- Solo frases textuales comprobadas, con obra y año. Cambian cada día. La relación con hoy es interpretación nuestra, sin poner en boca de Martí lo que no dijo.

## Avisos al teléfono
Escribir `data/avisos.json` y hacer push envía una notificación (flujo `.github/workflows/avisos.yml`).
Formato: `{"id":"AAAA-MM-DD-HHMM","titulo":"…","cuerpo":"…","url":"#directo"}` (url: `#portada` o `#directo`).
Enviar SOLO: al publicar la edición de las 06:00, y en una actualización en directo si es urgente (nuevo ataque, algo grave confirmado en cualquier provincia, cambio político grande en Cuba). Sin rumores ni avisos repetidos. No tocar el archivo en los demás casos. Nunca subir claves al repo.
