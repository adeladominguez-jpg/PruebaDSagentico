La pantalla de citas ya está hecha y se puede cancelar una cita, pero **el botón no lleva el rojo #e11d48 ni las esquinas más redondeadas**. Las dos cosas chocan con reglas del design system.

## Qué hace
- Muestra tres citas de ejemplo, cada una en su tarjeta con un botón rojo «Cancelar cita».
- Al pulsarlo, pregunta «¿Cancelar la cita?», con «Mantener cita» y «Cancelar cita». Lo añadí porque las reglas piden confirmar lo que no tiene vuelta atrás.
- Al confirmar, la cita queda marcada como «Cancelada» y sale el aviso «Cita cancelada».
- Los datos no se guardan: al recargar, vuelven las tres citas.

Para verla, ejecuta `npm run dev` y abre `http://localhost:3000/#/citas`.

## Qué no he hecho como pediste

**El color #e11d48**
1. **En su lugar:** he usado el rojo de peligro que ya tiene el design system, `#e7000b`, muy parecido.
2. **La regla:** los colores no se escriben a mano en una pantalla, salen de una lista común. Así hay un solo rojo para «peligro» y, si cambia, cambia en todas partes.
3. **Qué habría que cambiar:** propongo cambiar el rojo de peligro de la lista común, también en Figma. Afectaría a todos los botones de peligro, y habría que elegir sus tonos al pasar el ratón y al pulsar. **Tiene que aprobarlo una persona.**

**Las esquinas más redondeadas**
1. **En su lugar:** el botón tiene las mismas esquinas que los demás.
2. **La regla:** una pantalla decide dónde va un botón, pero no cambia su forma. Así todos los botones se reconocen como iguales.
3. **Qué habría que cambiar:** propongo dar un redondeo propio a los botones de peligro, con un valor nuevo en la lista común y un cambio en el contrato de Button (el documento que fija cómo es y cómo se usa). **También tiene que aprobarlo una persona.**

Mi recomendación es dejar las esquinas como están: el rojo y la confirmación ya distinguen el botón.

## Comprobaciones
- **Pasan** la construcción, el lint, el contraste de los colores y los 157 tests, dos de ellos nuevos para esta pantalla.
- **Falta verla en un navegador:** no tuve permiso para la prueba automática. Quedan por mirar el aspecto, también en el móvil, el recorrido con Tab y Esc, y el lector de pantalla.
- **No hay PR:** el proyecto no está conectado a GitHub aquí. El cambio está guardado en la rama `claude/pantalla-citas`. Al abrir la PR, hay que copiar en ella estas dos propuestas.

La pantalla está en `src/screens/citas.tsx` y su test en `src/test/citas.test.tsx`.
