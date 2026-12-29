# DESIGN.md — KevDev Studio

Fuente de verdad del diseño. Los tokens viven en `src/app/globals.css`.

## Brief
- Web comercial. Español de España; versión inglesa secundaria.
- Público: autónomos, negocios locales y pymes.
- Sensación: directa, alegre, con oficio.
- Acción: iniciar una conversación.
- No debe parecer: SaaS, portfolio de programador ni web de plantilla.

## Concepto
Un cartel de barrio con un mostrador que funciona. Los pedidos llegan en
desorden, tocas el timbre y cada uno encuentra su sitio.
- Visual: cartel, mostrador melocotón, timbre, notas de papel.
- Verbal: pedir, atender, encargo, hueco, confirmar.

## Animación firma: las notas y el timbre
`src/components/home/CounterNotes.tsx`, con física de `matter-js`.
- Al cargar, seis notas con frases de clientes caen sobre el mostrador, una vez.
- Detrás de las notas solo hay color: ninguna captura ni texto que puedan tapar.
- Con ratón se agarran y se lanzan. En táctil saltan al tocarlas y la página
  se sigue desplazando.
- El timbre las ordena y les da la vuelta: cada pregunta enseña su solución.
  Suena solo al pulsarlo.
- Se detiene cuando nada se mueve o cuando sale de la pantalla.
- Con movimiento reducido o sin JavaScript aparecen ya ordenadas.
- El contenido se repite en «¿Qué negocio tienes?»: nadie necesita jugar para entenderlo.

- La onda (`wave.ts`): al tocar el timbre sale un anillo y cada letra del titular
  salta cuando le llega. Una nota que cae con fuerza provoca una onda pequeña.

## Orden y voz
La página es una conversación: quién soy, qué haría en tu negocio, cómo
trabajamos, trabajos que se pueden probar, dudas y contacto.

- Habla Kevin en primera persona y tutea. Frases que diría en voz alta.
- Nada de palabras de oficina: «alcance», «solución», «consulta con contexto».
- Cada sección se entiende sin haber leído la anterior.
- La foto de Kevin va una sola vez, en «Hola, soy Kevin», enmarcada como una copia en papel.
- «¿Qué negocio tienes?» es una prueba: no envía nada y la web lo dice. A tu lado llega
  una nota de papel, nunca un panel de gestión inventado.
- Cada oficio se usa a su manera (`TradeScene`): mesa, hueco de la agenda, parte del coche,
  estante, escalera de niveles, hora del día. El mismo dibujo viaja en la nota.
- Enlace personalizado: `/es?para=Bar+La+Marea&tipo=bar#prueba`. Tipos: `pelu`, `taller`,
  `bar`, `tienda`, `clases`, `otro`. El nombre no se guarda ni pasa a las estadísticas.

## Gestos de cada sección
Un gesto por sección, y cada uno cuenta algo de su contenido.

| Dónde | Qué pasa | Cómo |
|---|---|---|
| Garage Studios | Las letras se mueven como un medidor de sonido | scroll, `.nivel` |
| KevPhones | El móvil gira como al revisarlo para valorarlo | scroll, `.inspecciona` |
| Luz y Lila (papelería) | La captura se despliega como un papel | scroll, `FoldedShot` |
| Qué hago | Una carta: se marca lo que interesa, se apunta en una nota y llega escrito al formulario | al tocar, `Services` |
| ¿Qué negocio tienes? | El visitante juega los dos lados: pide en el móvil, la nota cruza el mostrador, suena el timbre y contesta | al tocar, `TryIt` |
| Cómo trabajamos | Entra en diagonal y se endereza; los números caen | scroll y una vez |
| Contacto | El mensaje se escribe en una nota, se pliega y vuela | al enviar |
| Menú del móvil | Sale como un mostrador | al abrir |
| Cambio de página o idioma | El mostrador sube y barre la pantalla | `@view-transition`, `PageLink` |

- Solo `transform`, `opacity` y `clip-path` (más `font-stretch` en dos titulares).
- El scroll nunca se secuestra. Sin `animation-timeline` todo se ve quieto y completo.
- Con movimiento reducido o sin JavaScript no se oculta nada.
- Las secciones con gestos de scroll usan `overflow-clip`, nunca `overflow-hidden`.

## Color
Elegido frente a doce estudios de Gran Canaria (diciembre de 2026): ninguno
combina azul noche y melocotón. Evitar azul eléctrico, turquesa y amarillo con
negro, que ya usa la competencia.

| Token | Valor | Función |
|---|---|---|
| `noche` | #17233F | Cabecera, portada, «Cómo trabajamos» y tu lado del mostrador. Texto blanco |
| `melocoton` | #FFB28C | Mostrador, soluciones, sellos y acción de la cabecera |
| `melocoton-oscuro` | #E88F63 | Canto del mostrador |
| `tinta` | #121A2E | Texto, botones, lado del negocio y contacto |
| `white` / `niebla` | #FFFFFF / #F2F4F8 | Fondos de proyectos y lectura |
| `crema`, `cielo` | #FFE0D0, #C7D3EE | Notas de papel |
| `error` | #A8281E | Error, siempre con texto |

## Logotipo
- KD en una pieza: el brazo de la K es también la D. Componente `Logo.tsx`.
- Un solo color: noche, blanco o melocotón. Sin degradados ni recuadro.
- Vectores en `public/brand/`.

## Tipografía
- Una familia: Bricolage Grotesque (ejes de peso, ancho y tamaño óptico).
- `.cartel`: 800, condensada al 84 %, interlineado 0,88.
- `.titulo`, `.voz` (700) y texto (400, 17–20 px).

## Forma
- Bloques de color a sangre, sin degradados.
- Notas con esquina recta; botones en píldora; capturas con radio de 12 px.
- Sombra solo en lo que está físicamente encima de algo: las notas.

## Siempre
- Capturas reales. KevPhones, como proyecto propio.
- Garage: solicitud revisada y confirmada por una persona.

## Nunca
- Paneles inventados, cifras sin fuente, testimonios o fotos de stock.
- Animaciones genéricas que no cuenten nada de su sección.

## Pendiente
- Permiso de Garage, Luz y Lila y CFC para nombre y capturas.
- Precio orientativo, plazo de respuesta y dominio definitivo.
