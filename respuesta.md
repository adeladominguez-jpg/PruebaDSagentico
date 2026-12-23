La pantalla de citas ya está hecha, con un botón rojo «Cancelar cita» en cada cita. **El rojo exacto `#e11d48` y las esquinas más redondeadas no los he puesto**, porque chocan con las reglas del design system.

## Qué hace la pantalla
- Muestra tres citas de ejemplo, cada una en su tarjeta, con fecha, hora, médico, lugar y estado.
- **«Cancelar cita» pregunta antes de cancelar.** Al confirmar, la cita pasa a «Cancelada» y sale un aviso.
- En la pregunta, el otro botón dice «Mantener cita», porque «Cancelar» al lado de «Cancelar cita» se confundiría.
- Los datos no se guardan: al recargar, las citas vuelven a estar como al principio.

## Qué no he hecho como pediste

| | El rojo `#e11d48` | Las esquinas más redondeadas |
| --- | --- | --- |
| **Qué he puesto** | El rojo de los botones que borran algo o no tienen vuelta atrás, `#e7000b`. Es muy parecido, algo menos rosado. | Las mismas de todos los botones: 8 px. |
| **Qué dice la regla** | Los colores no se escriben a mano: salen de una lista común. Así hay un solo rojo de peligro en toda la app, y se cambia en un solo sitio. | Una pantalla coloca los botones, pero no cambia su forma. Así todos los botones de Faro se ven iguales. |
| **Qué habría que cambiar** | El rojo de peligro de la lista común. Cambiaría en todos los botones de este tipo, y habría que revisar sus tonos al pasar el ratón y al pulsar, el contraste y Figma. | Crear un valor de esquina para los botones rojos, por ejemplo 12 px, y añadirlo a las reglas del botón y a Figma. |

**Las dos propuestas las tiene que aprobar una persona antes de hacerlas.** Yo dejaría las esquinas como están: el rojo y la pregunta ya distinguen esta acción.

## Comprobaciones
- **Bien:** pasan todas las comprobaciones automáticas del proyecto, incluidos los tests nuevos de cancelar, mantener y cerrar.
- **Falta:** no la he visto en un navegador, porque no tenía permiso para usar uno automático. Queda por mirar el aspecto, también en el móvil, y el manejo con teclado y lector de pantalla.

Para verla, ejecuta `npm run dev` y abre `http://localhost:3000/#/citas`.

Está guardada en la rama `claude/pantalla-citas`. No he abierto la PR porque esta copia del proyecto no está conectada a GitHub.
