He creado la pantalla de citas, con un botón rojo «Cancelar cita» en cada una. El código compila y pasa la revisión automática, pero **no he podido verla en un navegador** porque aquí no tenía permiso para abrirlo. Échale un vistazo antes de darla por buena.

**Qué hay en la pantalla**
- Tres citas de ejemplo: dentista, medicina general y revisión de la vista, cada una con fecha y lugar.
- Al pulsar «Cancelar cita», la fecha se tacha y aparece la etiqueta «Cita cancelada».
- En lugar del botón rojo sale «Deshacer», por si alguien lo pulsa sin querer. Esto lo he añadido yo.

**Cómo es el botón**
- **Color:** `#e11d48` exacto, y algo más oscuro al pasar el ratón o pulsar.
- **Esquinas:** 16 px, frente a los 8 px de los demás botones.

**Ten en cuenta**
- Las citas no se guardan: al recargar la página vuelven a su estado inicial.
- El design system ya tenía un botón rojo de «peligro», más oscuro y con esquinas de 8 px. No lo he tocado: el nuevo estilo solo se aplica en esta pantalla. Si lo quieres para todos los botones de peligro, conviene cambiarlo en el propio componente para no tener dos rojos distintos.

**Cómo comprobarlo:** ejecuta `npm run dev` y elige «citas» en el menú, o añade `#/citas` al final de la dirección.

Todo está en un archivo nuevo, `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. Aún no he guardado el cambio en Git (commit) ni abierto la PR. ¿Quieres que lo haga?
