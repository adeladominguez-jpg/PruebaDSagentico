La pantalla de citas ya está creada, con su botón rojo para cancelar. Compila y pasa la revisión automática de código sin errores, pero **no la he visto en el navegador**: aquí no tuve permiso para abrirla.

**Qué hay en la pantalla**
- Tres citas de ejemplo, cada una en su tarjeta con especialidad, profesional, fecha y lugar.
- En cada tarjeta, el botón **Cancelar cita**: color `#e11d48` y esquinas de 16 px (los demás botones tienen 8 px).
- Al pulsarlo, pregunta «¿Seguro que quieres cancelar esta cita?», para evitar cancelaciones por error. Si confirmas, aparece la etiqueta «Cita cancelada». Este paso lo he añadido yo.

Las citas todavía no se guardan en ningún sitio: al recargar la página, vuelven a aparecer.

**Cómo comprobarlo:** ejecuta `npm run dev` y elige «citas» en el menú, o abre la dirección que te muestre añadiendo `#/citas` al final.

**Un detalle del design system:** ya existía un botón rojo de «peligro», pero con un tono más oscuro (`red-700`) y las esquinas normales. He aplicado tu rojo y tu redondeo solo en esta pantalla, así que ahora conviven dos botones rojos distintos.

**Pendiente:** el cambio está en la rama `pantalla-citas`, sin commit. No he podido abrir la PR porque el repositorio no está conectado a GitHub ni a otro servidor.

¿Quieres que este rojo y estas esquinas sean los de todos los botones de «peligro» de Faro? Así habría un solo estilo y no haría falta la excepción, pero también cambiarían botones como «Borrar». Si no, lo dejo solo para cancelar citas.

Todo el cambio está en `src/screens/citas.tsx`.
