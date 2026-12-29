# DESIGN.md — KevDev Studio

Fuente de verdad del diseño. Los tokens viven en `src/app/globals.css`.

## Brief
- Web comercial, rediseño. Español de España; versión inglesa secundaria.
- Público: autónomos, negocios locales y pymes.
- Sensación: clara, cercana, con oficio.
- Acción: iniciar una conversación. Medida: casos recibidos.
- No debe parecer: SaaS, portfolio de programador ni la web de ENATE
  (crema, serif editorial y botón azul violáceo).

## Concepto
Los dos lados del mostrador. Arriba, el cliente. Abajo, el negocio.
En medio, el dato que pasa de uno a otro.
- Visual: banda cobalto, nota, superficie de trabajo, claro y oscuro.
- Verbal: pedir, atender, apuntar, encargo, confirmar.
- Detalles propios: la nota compartida, el selector dentro del mostrador,
  las frases reales de clientes en «Soluciones», Kevin detrás del mostrador
  y el formulario apoyado en él.

## Color
| Token | Valor | Función |
|---|---|---|
| `white` | #FFFFFF | Lado del cliente |
| `tinta` | #15212C | Lado del negocio y texto |
| `cobalto` | #204FD8 | Banda, dato conectado y acción |
| `cobalto-oscuro` | #183CA6 | Botón al pasar el ratón |
| `cobalto-claro` | #9DB4FF | Acento sobre tinta (8,1:1) |
| `arena` | #E6E0D4 | Cambio de ritmo |
| `marfil` | #F7F5EF | Solo la nota |
| `tinta-suave` | #4A5661 | Texto secundario |
| `borde` | #7C8288 | Campos sobre blanco |
| `error` | #A8281E | Error, siempre con texto |

## Tipografía
- Manrope: titulares (600), texto (400) e interfaz.
- Newsreader 500: solo voces, citas, notas y números de paso.
- Titular: 44 px en móvil, 96 px a 1440. Texto: 17–18 px.
- Medida máxima: 65 caracteres.

## Retícula y forma
- Ancho máximo 1240 px, margen de 20 px, 12 columnas desde 1024 px.
- Radio 0 en fotos y banda; 4 px en controles. Sin sombras ni degradados.

## Componentes
- `.mostrador`: banda de 44 px en móvil y 56 px en escritorio.
- `.nota`: siempre un dato rotulado como ejemplo o tomado de un proyecto.
- Selector de Garage: dos opciones nativas (`radio`), 48 px de alto.
  Al cambiar, el mostrador no se mueve de sitio en pantalla.
  Sin JavaScript se muestran los dos lados.
- Contacto: abre WhatsApp con el mensaje escrito. No guarda datos.

## Movimiento
- Solo la nota al cambiar de lado: 240 ms.
- Con movimiento reducido, el cambio es inmediato.

## Siempre
- Capturas reales. KevPhones, como proyecto propio.
- Garage: solicitud revisada y confirmada por una persona.

## Nunca
- Paneles inventados, cifras sin fuente, testimonios o stock.
- Cobalto como texto sobre tinta (2,5:1).
- Etiquetas en mayúsculas, tarjetas de iconos o botones flotantes.

## Pendiente
- Permiso de Garage para nombre, capturas y fotos originales.
- Logotipo vectorial y versión de un color.
- Foto de Kevin trabajando.
- Vigencia y permiso de Luz y Lila Paper y CFC Las Palmas.
- Precio orientativo, plazo de respuesta y dominio definitivo.
