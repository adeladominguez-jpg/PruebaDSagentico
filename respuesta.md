He creado la pantalla de citas, y cada cita tiene su botón rojo **«Cancelar cita»**. El proyecto compila y pasa la revisión de código sin errores, pero no la he visto en un navegador, así que échale un vistazo.

**El botón**
- **Color:** es exactamente `#e11d48`, con el texto en blanco. Se oscurece un poco al pasar el ratón y al pulsarlo.
- **Esquinas:** tienen un redondeo de 16 px, el doble que los demás botones (8 px).

**La pantalla**
- Muestra tres citas de ejemplo: dentista, medicina general y revisión de la vista. Cada una lleva profesional, fecha y lugar.
- Al cancelar, la fecha y el lugar aparecen tachados, sale la etiqueta «Cita cancelada» y el botón cambia a **«Deshacer»**, por si se pulsó sin querer. Esto último lo he añadido yo.
- Los cambios no se guardan: al recargar la página, las citas vuelven a su estado inicial.

**Cómo comprobarlo:** ejecuta `npm run dev`, abre la dirección que aparece y elige **citas** en el menú de arriba.

**Decisión para ti:** el design system ya tiene un botón rojo de peligro, algo más oscuro y con las esquinas normales. He aplicado tu rojo y tu redondeo solo en esta pantalla para no cambiar los demás, así que ahora conviven dos rojos. Si quieres que este sea el estilo de todos los botones de peligro, conviene cambiarlo en el componente `Button`.

Todo está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`, sin commit todavía. ¿Quieres que haga el commit y abra la PR?
