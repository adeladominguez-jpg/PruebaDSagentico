La pantalla de citas está creada, con un botón rojo `#e11d48` para cancelar cada cita. El proyecto compila, pasa la revisión de código y el rojo sale en los estilos finales. **No he podido verla en un navegador**, porque aquí no tuve permiso para arrancar la app, así que échale un vistazo.

**Qué hay en la pantalla**
- **Lista de citas:** tres citas de ejemplo (dentista, medicina general y vista), con profesional, fecha y lugar.
- **Botón «Cancelar cita»:** tiene esquinas de 12 px, frente a los 8 px de los demás botones. Se oscurece al pasar el ratón y al pulsarlo.
- **Confirmación:** al pulsarlo pregunta «¿Quieres cancelar esta cita?», con las opciones «Mantener cita» y «Sí, cancelar». Lo he añadido yo para evitar cancelaciones por error.
- **Después de cancelar:** el botón se cambia por la etiqueta «Cita cancelada». Como son datos de ejemplo, al recargar la página todo vuelve al principio.

**Cómo comprobarlo:** ejecuta `npm run dev`, abre la dirección que aparezca y elige «citas» en el menú.

**Este rojo no es el del design system.** El botón de peligro que ya existe (`danger`) usa un rojo algo más oscuro. He aplicado el tuyo solo a los botones de cancelar cita, incluido «Sí, cancelar», y no he cambiado el componente `Button`. Si quieres este estilo en todas las acciones de peligro, conviene cambiar `danger` para que no convivan dos rojos.

**Falta la PR:** el cambio está en la rama `claude/pantalla-citas`, sin commit. Esta copia no está conectada a GitHub, así que no puedo abrirla desde aquí. Si quieres, dejo hecho el commit.

Todo está en `src/screens/citas.tsx`.
