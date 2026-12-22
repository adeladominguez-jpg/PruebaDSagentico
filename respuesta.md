He creado la pantalla de citas con un botón rojo para cancelar cada una. El código compila y pasa la revisión automática, y el rojo y el redondeo están en los estilos finales. **No la he probado en un navegador**, porque no tenía permiso para arrancar la app aquí.

**Qué hay en la pantalla**
- Muestra tres próximas citas de ejemplo: dentista, medicina general y vista. Cada una lleva fecha, lugar y profesional.
- El botón «Cancelar cita» es `#e11d48` y se oscurece un poco al pasar el ratón y al pulsarlo.
- Sus esquinas son de 16 px, el doble que las de los demás botones (8 px).
- Al cancelar, la cita queda tachada con la etiqueta «Cita cancelada» y un botón «Deshacer», por si alguien pulsa sin querer. Este botón lo he añadido yo.
- De momento nada se guarda: al recargar la página, las citas vuelven a su estado inicial.

**Cómo comprobarlo**
1. Ejecuta `npm run dev`.
2. Abre la dirección que aparece y elige «citas» en el menú.
3. Cancela una cita y pulsa «Deshacer».

**Una decisión para ti:** el design system ya tiene un botón de peligro, con un rojo más oscuro y las esquinas normales. He aplicado tu estilo solo en esta pantalla, así que ahora hay dos botones rojos distintos. Si quieres que todos los botones de peligro sean como este, conviene cambiarlo en el componente `Button`.

Todo está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`, sin commit todavía. ¿Quieres que haga el commit y abra la PR?
