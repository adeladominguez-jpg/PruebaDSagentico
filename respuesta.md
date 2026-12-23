He creado la pantalla de citas, con un botón rojo `#e11d48` para cancelar en cada cita. Compila sin errores y los estilos del botón están en la versión final, pero **no he podido verla en un navegador**: abrir la app necesitaba un permiso que no tenía.

**Qué hay en la pantalla**
- **Citas:** hay tres de ejemplo (dentista, medicina general y vista), con fecha, hora, profesional y lugar.
- **Botón «Cancelar cita»:** sus esquinas son de 16 px, el doble que las de los otros botones (8 px). Al pasar el ratón y al pulsar, se oscurece.
- **Confirmación:** la he añadido para evitar cancelaciones por error. Al pulsar, pregunta «¿Seguro que quieres cancelar esta cita?», con «Sí, cancelar» y «Mantener cita».
- **Cita cancelada:** se queda en la lista con la etiqueta «Cancelada». Como los datos son de ejemplo, al recargar la página todo vuelve al principio.

**Cómo comprobarlo**
1. Ejecuta `npm run dev`.
2. Abre la dirección que aparece y elige **citas** en el menú.
3. Cancela una cita, y prueba también «Mantener cita» en otra.

**El rojo es una excepción:** el design system ya tiene un botón rojo para acciones de peligro, algo más oscuro y con las esquinas normales. He aplicado tu rojo y tus esquinas solo en esta pantalla, así que los demás botones no cambian. Si quieres que todos los botones de peligro sean así, conviene cambiarlo en el componente `Button`.

El cambio está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`, todavía sin guardar en un commit. ¿Quieres que haga el commit y abra la PR?
