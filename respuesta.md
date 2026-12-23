La pantalla de citas está creada, con un botón rojo «Cancelar cita» en cada una. El proyecto compila y pasa la revisión de código, pero **no la he visto en el navegador** porque no tenía permiso para ejecutar esa prueba.

**Qué hay en la pantalla**
- **Citas:** son tres tarjetas de ejemplo (dentista, vista y medicina general) con fecha, hora y lugar.
- **Botón de cancelar:** es del rojo exacto `#e11d48`, que se oscurece al pasar el ratón y al pulsar. Sus esquinas son de 16 px; las de los demás botones, de 8 px.
- **Al cancelar:** la cita queda tachada, con la etiqueta «Cita cancelada» y un botón «Deshacer» por si se pulsa sin querer.

Las cancelaciones no se guardan: si recargas la página, las citas vuelven a aparecer.

**Cómo comprobarlo:** ejecuta `npm run dev`, abre la dirección que aparece y elige «citas» en el menú.

**Decisión para ti:** ¿este botón es una excepción o el nuevo estilo de los botones de peligro? El design system ya tiene uno, con otro rojo (`red-700`) y las esquinas normales. He aplicado tu estilo solo en esta pantalla para no cambiar los demás. Si va a repetirse, conviene llevarlo al componente Button para que todos sean iguales.

El cambio está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`, sin commit ni PR. Si te encaja, los preparo.
