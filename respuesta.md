He creado la pantalla de citas, con un botón rojo «Cancelar cita» en cada una. El código compila y pasa la revisión automática. También he comprobado que el rojo y el redondeo están en los estilos finales, pero no he podido abrir la pantalla en un navegador, así que échale un vistazo.

**Qué hay en la pantalla**
- **Citas:** hay tres de ejemplo (dentista, medicina general y vista), con profesional, fecha, lugar y estado.
- **Botón «Cancelar cita»:** es de color `#e11d48` y tiene las esquinas de 16 px, el doble que los demás botones (8 px). Se oscurece un poco al pasar el ratón y al pulsarlo.
- **Al pulsarlo:** la cita pasa de «Confirmada» a «Cancelada» y aparece un botón «Deshacer», por si alguien le da sin querer. Lo he añadido yo.

Los datos no se guardan: al recargar la página, las citas vuelven a su estado inicial.

**Cómo verla:** ejecuta `npm run dev`, abre la dirección que aparezca y elige «citas» en el menú (`#/citas`).

**Ten en cuenta**
- **Es una excepción al design system:** el botón «peligro» que ya existe usa otro rojo, más oscuro, y las esquinas normales. He aplicado tu estilo solo en esta pantalla, sin tocar el componente. Si quieres este aspecto para todas las acciones de cancelar o borrar, conviene cambiarlo en el propio `Button`.
- **Falta la PR:** el cambio está en la rama `claude/pantalla-citas`, sin commit. Esta copia no está conectada a GitHub, así que desde aquí no puedo abrir la PR que piden vuestras normas.

Todo está en un archivo nuevo, `src/screens/citas.tsx`.
