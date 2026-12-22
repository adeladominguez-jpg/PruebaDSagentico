He creado la pantalla de citas con su botón rojo para cancelar. El código pasa la revisión automática y la app compila, pero **no he podido verla en un navegador** porque faltaba el permiso para abrirla. Échale un vistazo antes de darla por buena.

**La pantalla**
- Muestra tres citas de ejemplo (dentista, vista y medicina general) con profesional, lugar, fecha y hora.
- Cada cita tiene su botón **Cancelar cita**.
- Al pulsarlo, un aviso pregunta si quieres cancelarla, con las opciones «Mantener cita» y «Sí, cancelar». Lo he añadido para evitar cancelaciones por error.
- Si confirmas, la cita queda tachada y con la etiqueta «Cita cancelada». Aún no se guarda nada: al recargar, las citas vuelven a aparecer.

**El botón**
- **Color:** es `#e11d48`, y se oscurece al pasar el ratón y al pulsarlo.
- **Esquinas:** son de 16 px, el doble que los demás botones (8 px).
- **Dónde se aplica:** también lo lleva «Sí, cancelar». El resto de botones de Faro no cambia.

**Cómo comprobarlo:** ejecuta `npm run dev` y elige **citas** en el menú de arriba.

**Una excepción en el design system:** Faro ya tiene un botón de peligro, con otro rojo y esquinas de 8 px. El tuyo es un caso especial que solo existe en esta pantalla. Si quieres que todas las acciones de peligro se vean así, lo mejor sería cambiar el botón común.

Todo está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. No he hecho commit ni abierto la PR; si te convence, dímelo y lo hago.
