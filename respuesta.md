He creado la pantalla de citas, y cada cita tiene su botón rojo **Cancelar cita**. El proyecto compila y pasa las comprobaciones de código, pero no he podido verla en un navegador porque aquí no tenía permiso. Échale un vistazo antes de darla por buena.

**Qué hay en la pantalla**
- Hay tres citas de ejemplo (dentista, medicina general y revisión de la vista), con profesional, fecha, hora y lugar.
- Al pulsar **Cancelar cita** se abre un aviso para confirmar, con **Mantener cita** y **Sí, cancelar**. Lo he añadido para que nadie cancele sin querer.
- Al confirmar, el botón desaparece y la cita queda marcada como «Cancelada».
- Los cambios se pierden al recargar, porque todavía no hay datos reales.

**Cómo es el botón**
- **Color:** es `#e11d48`, y se oscurece un poco al pasar el ratón y al pulsarlo.
- **Esquinas:** son de 16 px, el doble que los 8 px de los demás botones.
- **Dónde se aplica:** solo en esta pantalla, también en **Sí, cancelar**. Los demás botones no cambian.

**Cómo comprobarlo:** ejecuta `npm run dev` y elige «citas» en el menú, o abre `#/citas`.

**Una decisión para ti:** el design system ya tiene un botón rojo de peligro (`danger`), con otro tono y las esquinas normales, así que ahora conviven dos rojos parecidos. Si quieres este estilo para todas las acciones de cancelar o borrar, lo mejor sería cambiar `danger`. Si es solo para citas, puede quedarse así.

Todo está en `src/screens/citas.tsx`, sin guardar aún en git. Si te convence, creo la rama y abro la PR.
