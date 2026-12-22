La pantalla de citas ya está creada, con un botón rojo «Cancelar cita» en cada cita. El proyecto compila y pasa la revisión de código, pero **no he podido verla en el navegador** por falta de permiso. Échale un vistazo antes de darla por buena.

**Qué hay en la pantalla**
- Tres próximas citas de ejemplo: dentista, medicina general y revisión de la vista. Cada una muestra el profesional, el lugar y la fecha.
- Al pulsar «Cancelar cita», la fecha se tacha, aparece la etiqueta «Cita cancelada» y el botón cambia a «Deshacer», por si alguien pulsa sin querer.
- Cancelar solo cambia lo que se ve: al recargar, las citas vuelven a aparecer.

**El botón de cancelar**
- **Color:** es exactamente `#e11d48`, y se oscurece un poco al pasar el ratón y al pulsar.
- **Esquinas:** tienen 16 px de redondeo; los demás botones tienen 8 px.

**Cómo verla:** ejecuta `npm run dev` y abre `#/citas`, o elige «citas» en el menú de arriba.

**El color y el redondeo están solo en esta pantalla.** El design system ya tiene un botón de peligro (`danger`), con otro rojo y las esquinas normales, y no lo he tocado. Si quieres que todos los botones de peligro sean así, lo mejor es cambiarlo en `Button`.

Todo está en un archivo nuevo, `src/screens/citas.tsx`. No he hecho commit ni abierto la PR; si te convence, dímelo y la preparo en una rama.
