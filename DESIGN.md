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
- Visual: cartel, mostrador amarillo, timbre, notas de papel.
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
- El contenido se repite en «Soluciones»: nadie necesita jugar para entenderlo.

## Otros movimientos
- Los nombres de proyecto se ensanchan y las capturas suben al hacer scroll
  (solo en navegadores con `animation-timeline`; en el resto, quietos).
- La nota de Garage cruza el mostrador al cambiar de lado.

## Color
Base: azul, amarillo, tinta y blanco. Los demás colores solo aparecen en
piezas pequeñas de papel, nunca como fondo de sección.

| Token | Valor | Función |
|---|---|---|
| `cobalto` | #2450F5 | Portada y «El estudio». Texto blanco |
| `amarillo` | #FFC928 | Solo el mostrador y la acción de la cabecera |
| `amarillo-oscuro` | #E0A900 | Canto del mostrador |
| `tinta` | #10151F | Texto, botones, lado del negocio y contacto |
| `white` / `niebla` | #FFFFFF / #EEF1F8 | Fondos de proyectos y lectura |
| `naranja` | #FF6A3D | Timbre y nota de Garage. Texto tinta |
| `lila`, `rosa` | #C9B6FF, #FFB8D2 | Notas de papel |
| `error` | #A8281E | Error, siempre con texto |

## Tipografía
- Una familia: Bricolage Grotesque (ejes de peso, ancho y tamaño óptico).
- `.cartel`: 800, condensada al 84 %, interlineado 0,88.
- `.titulo`, `.voz` (700) y texto (400, 17–20 px).

## Forma
- Bloques de color a sangre, sin degradados.
- Notas con esquina recta; botones en píldora; capturas con radio de 12 px.
- Sombra solo en lo que está físicamente encima de algo: las notas.
- El logotipo va siempre sobre blanco.

## Siempre
- Capturas reales. KevPhones, como proyecto propio.
- Garage: solicitud revisada y confirmada por una persona.

## Nunca
- Paneles inventados, cifras sin fuente, testimonios o fotos de stock.
- Una segunda animación que compita con el timbre.

## Pendiente
- Permiso de Garage, Luz y Lila y CFC para nombre y capturas.
- Logotipo vectorial y versión de un color.
- Precio orientativo, plazo de respuesta y dominio definitivo.
