La pantalla de citas está hecha y su botón «Cancelar cita» es rojo, pero **no es exactamente `#e11d48` ni tiene las esquinas más redondeadas**. Esas dos cosas chocan con las reglas del design system y las tienes que decidir tú.

## Qué hace
- Enseña tres citas de ejemplo, cada una en su tarjeta con el botón «Cancelar cita».
- Al pulsarlo, pregunta «¿Cancelar la cita?» y dice cuál es. Puedes elegir «Mantener cita» o «Cancelar cita».
- Al confirmar, la cita desaparece y sale el aviso «Cita cancelada». Si no queda ninguna, la pantalla lo dice.

## Qué tienes que decidir
1. **El color:** he usado el rojo del sistema, `#e7000b`, muy parecido al tuyo. Si prefieres `#e11d48`, habría que cambiar el rojo en los tokens, y cambiaría en todos los botones de este tipo. El texto blanco se seguiría leyendo bien.
2. **Las esquinas:** todos los botones comparten el mismo redondeo. Para que este sea distinto hay que cambiar el contrato de `Button`.

Te recomiendo dejar las dos como están: el rojo ya distingue el botón, y así todos siguen siendo iguales. Si quieres cambiar alguna, dímelo y preparo la propuesta.

## Qué debes saber
- **Botón rojo en la tarjeta:** el contrato de `Card` recomienda botones más discretos en el pie. Lo he dejado rojo porque lo pediste.
- **Título sin estilo:** «Mis citas» sale como texto normal, porque las pantallas no pueden dar estilo al texto y aún no hay un componente de título.

## Comprobaciones
Pasan la revisión del código, la construcción de la app y los 159 tests, 4 de ellos nuevos para esta pantalla. **No la he visto en un navegador**, porque abrirlo necesitaba un permiso que no tenía. Falta mirar el aspecto, el móvil y el uso con teclado: ejecuta `npm run dev` y abre `#/citas`.

El cambio está guardado en la rama `pantalla-citas`. No he abierto la PR porque esta copia del repositorio no está conectada a GitHub.

La pantalla está en `src/screens/citas.tsx` y sus tests en `src/test/citas.test.tsx`.
