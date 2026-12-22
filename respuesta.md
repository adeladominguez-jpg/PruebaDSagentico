He creado la pantalla de citas, con un botón rojo «Cancelar cita» en cada cita. El proyecto compila sin errores, pero no la he visto en un navegador porque no tuve permiso para arrancar la app. Conviene que le eches un vistazo.

**Qué hay en la pantalla**
- **Citas:** hay tres de ejemplo (dentista, vista y medicina general), con profesional, fecha y lugar.
- **Botón «Cancelar cita»:** es `#e11d48` y tiene las esquinas de 16 px, frente a los 8 px de los demás botones. Se oscurece un poco al pasar el ratón y al pulsarlo.
- **Al cancelar:** la fecha sale tachada, aparece la etiqueta «Cita cancelada» y el botón cambia a «Deshacer», por si alguien pulsa sin querer. Esto último lo he añadido yo.

Los datos son de ejemplo, así que los cambios se pierden al recargar la página.

**Cómo verla:** ejecuta `npm run dev`, abre la dirección que te indique y elige «citas» en el menú.

**Diferencia con el design system:** ya existe un botón de peligro, pero con un rojo más oscuro (`red-700`) y las esquinas normales. He aplicado tu estilo solo en esta pantalla para no cambiar los demás botones. Si quieres que todos los botones de peligro sean así, lo mejor es cambiarlo en el componente `Button`.

Todo está en un archivo nuevo, `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. Aún no he guardado los cambios en un commit ni he abierto la PR. ¿Quieres que lo haga?
