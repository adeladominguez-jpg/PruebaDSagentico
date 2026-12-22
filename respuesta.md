La pantalla de citas ya está hecha y el botón «Cancelar cita» funciona, pero **no lleva el rojo `#e11d48` ni las esquinas más redondeadas**. Las dos cosas chocan con reglas del design system y las tiene que aprobar una persona.

## Qué hay
- **Lista de citas:** tres citas de ejemplo, cada una en su tarjeta con su botón rojo «Cancelar cita».
- **Confirmación:** al pulsarlo, una ventana dice qué cita vas a perder y deja elegir entre «Mantener cita» y «Cancelar cita».
- **Después de cancelar:** la cita desaparece y sale el aviso «Cita cancelada». Si no queda ninguna, la pantalla lo dice.

Las citas no se guardan: al recargar, vuelven a salir.

## Lo que no he hecho como pediste

**1. El rojo `#e11d48`**
- **En su lugar:** el rojo que ya usa el design system para acciones sin vuelta atrás, `#e7000b`. Se parece bastante.
- **La regla:** los colores no se escriben a mano en una pantalla, salen de una lista común (los tokens). Así hay un solo rojo de peligro en toda la app, y `#e11d48` no está en esa lista.
- **Propuesta, que tiene que aprobar una persona:** añadir `#e11d48` a los tokens y usarlo como rojo de peligro en toda la app, con sus tonos para cuando se pasa el ratón o se pulsa. Habría que volver a medir el contraste y actualizar Figma.

**2. Las esquinas más redondeadas**
- **En su lugar:** las mismas que los demás botones, de 8 px.
- **La regla:** una pantalla coloca los botones, pero no cambia su forma. Así todos se ven iguales.
- **Propuesta, que tiene que aprobar una persona:** crear un token de redondeo para los botones de peligro, por ejemplo de 12 px, y cambiar el contrato de Button. Afectaría a todos los botones de peligro, no solo a este.

Mi recomendación es dejar las dos cosas como están: el botón ya destaca por ser rojo.

## Cómo comprobarlo
Ejecuta `npm run dev` y abre la página `citas` en el menú de arriba.

- **Comprobado:** pasan la construcción de la app, los 158 tests (3 nuevos, de esta pantalla), el contraste y la revisión del código.
- **Sin comprobar:** no he podido abrirla en un navegador. Falta mirar cómo se ve en móvil y ordenador, y recorrerla con el teclado y con un lector de pantalla.
- **Título sin estilo:** «Próximas citas» sale como texto normal, porque las pantallas no pueden dar estilo al texto y todavía no hay un componente de título.

Los cambios están guardados en la rama `claude/pantalla-citas`. **No he abierto la PR** porque esta copia no está conectada a GitHub.
