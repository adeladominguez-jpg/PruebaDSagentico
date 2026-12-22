He creado la pantalla de citas, y cada cita tiene su botón «Cancelar cita» en rojo `#e11d48`. Sus esquinas son de 16 px, frente a los 8 px de los demás botones. El proyecto compila y pasa la revisión de código, y los estilos del botón están en el resultado. No he podido verla en el navegador porque no tenía permiso para arrancar la app.

**Qué hace la pantalla**
- Muestra dos citas de ejemplo, dental y vista, con profesional, fecha y lugar.
- Al pulsar «Cancelar cita» se abre una ventana de confirmación, para que nadie cancele sin querer. Se puede elegir «Mantener cita» o «Sí, cancelar», que lleva el mismo estilo rojo.
- Si se confirma, el botón desaparece y la tarjeta muestra «Cita cancelada».
- Como no hay datos reales conectados, al recargar la página las citas vuelven a su estado inicial.

**Cómo comprobarlo:** ejecuta `npm run dev` y abre `#/citas`, que ya aparece en el menú.

**El rojo:** el design system ya tiene un botón de peligro (`danger`), con un rojo más oscuro y esquinas de 8 px. He aplicado tu estilo solo en esta pantalla, así que ahora conviven dos rojos para acciones de este tipo. Si quieres que este sea el estilo de todos los botones de peligro de Faro, lo mejor es cambiarlo en `src/components/Button.tsx`; dímelo y lo hago.

Todo está en un archivo nuevo, `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. Aún no he hecho commit ni abierto la PR; si te convence, me encargo.
