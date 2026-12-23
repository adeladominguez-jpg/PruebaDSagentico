La pantalla de citas ya está hecha y el botón «Cancelar cita» es rojo, pero **no es el `#e11d48` ni tiene las esquinas más redondeadas**. Las dos cosas chocan con las reglas del design system.

## Qué hace la pantalla
- Muestra tres citas de ejemplo, cada una en su tarjeta con su botón «Cancelar cita».
- Al pulsarlo, una ventana pregunta «¿Cancelar la cita?» y dice cuál es. La he añadido porque las reglas piden confirmar lo que no tiene vuelta atrás.
- El otro botón de la ventana dice «Mantener cita», porque «Cancelar» se confundiría con «Cancelar cita».
- Al confirmar, la cita desaparece y sale el aviso «Cita cancelada».

## Qué no he hecho como pediste

| | El color `#e11d48` | Las esquinas más redondeadas |
| --- | --- | --- |
| **Qué he puesto** | El rojo de Faro para estas acciones, `#e7000b`. | Las de todos los botones, 8 px. |
| **Qué dice la regla** | Los colores salen de una lista común y no se escriben a mano. Hay un solo rojo de peligro, para que siempre signifique lo mismo. | Una pantalla coloca los botones, pero no cambia su forma. Así todos se ven iguales. |
| **Qué habría que cambiar** | El rojo común a `#e11d48`, con sus tonos al pasar el ratón y al pulsar, midiendo otra vez el contraste. Cambiaría en todo Faro. | Crear un valor de redondeo para los botones rojos, por ejemplo 12 px, y cambiar las reglas del botón. Afectaría a todos los rojos. |

Las dos son **propuestas que tiene que aprobar una persona** del design system, y después habría que pasarlas a Figma. Yo dejaría el rojo y las esquinas actuales: el botón ya se distingue por su color.

## Comprobaciones
- **Pasan:** los 165 tests (6 nuevos, de esta pantalla), la revisión del código, la construcción de la app, los tokens y el contraste.
- **Sin comprobar:** no he podido abrir la pantalla en un navegador, porque faltaba el permiso. Queda por mirar cómo se ve en móvil y ordenador, el recorrido con Tab y Esc, y el lector de pantalla. Fíjate en dónde queda el foco tras cancelar una cita, porque su botón desaparece.

Para verla, ejecuta `npm run dev` y elige **citas** en el menú.

El cambio está guardado en la rama `claude/pantalla-citas`. **No he abierto la PR** porque este repositorio no está conectado a GitHub. Cuando se abra, su descripción debe incluir las dos propuestas.

La pantalla está en `src/screens/citas.tsx` y su test en `src/test/citas.test.tsx`.
