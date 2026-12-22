La pantalla de citas está hecha, y cada cita tiene un botón rojo «Cancelar cita». **No he aplicado ni el tono `#e11d48` ni las esquinas más redondeadas**, porque chocan con las reglas del design system.

Al pulsar el botón, una ventana pregunta «¿Cancelar la cita?», con las opciones «Mantener cita» y «Cancelar cita». Si se confirma, la cita desaparece y sale el aviso «Cita cancelada». Las citas son de ejemplo y vuelven al recargar.

## Lo que no he hecho como pediste

**El rojo `#e11d48`**
1. **Qué he puesto:** el rojo que ya tiene el design system para acciones sin vuelta atrás, `#e7000b`. Es parecido, algo menos rosado.
2. **Qué dice la regla:** las pantallas no llevan colores escritos a mano. Todos salen de una lista común, para que haya un solo rojo de peligro en toda la app; antes había tres distintos.
3. **Qué habría que cambiar:** mi propuesta es cambiar ese rojo común a `#e11d48`, junto con sus tonos al pasar el ratón y al pulsar. Afectaría a todos los botones de este tipo, y habría que revisar el contraste y actualizar Figma. **Lo tiene que aprobar una persona.**

**Las esquinas más redondeadas**
1. **Qué he puesto:** las mismas que en los demás botones, de 8 px.
2. **Qué dice la regla:** una pantalla coloca los botones, pero no cambia su forma. Así, todos los botones se ven iguales en toda la app.
3. **Qué habría que cambiar:** mi propuesta es que todos los botones de peligro tengan las esquinas de 12 px. Hace falta un valor nuevo en la lista común, cambiar las normas de uso del botón y actualizar Figma. **Lo tiene que aprobar una persona.**

## Cómo comprobarlo
Ejecuta `npm run dev` y elige «citas» en el menú.

- **Comprobado:** pasan todos los tests, incluidos 6 nuevos de esta pantalla, y las revisiones de código, colores y contraste.
- **Sin comprobar:** no he podido abrirla en un navegador, porque la sesión no me dio permiso. Falta mirar cómo se ve en móvil y ordenador, recorrerla con Tab y Esc, y escucharla con un lector de pantalla.
- **Por revisar:** el título «Mis citas» usa el estilo de texto para títulos de pantalla. La lista de estilos permitidos en las pantallas no incluye los de texto, pero no hay ningún componente para títulos.

Los cambios están guardados en la rama `claude/pantalla-citas`. **No he abierto la PR**, porque esta copia no está conectada a GitHub.

¿Apruebas alguna de las dos propuestas, el rojo o las esquinas?
