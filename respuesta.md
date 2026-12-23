La pantalla de citas está lista en `src/screens/citas.tsx`, con un botón rojo «Cancelar cita» en cada cita. Compila y pasa la revisión de código, y los estilos del botón salen bien en el CSS generado. No la he visto en un navegador, así que échale un vistazo.

**La pantalla:** muestra tres citas de ejemplo (dentista, medicina general y revisión de la vista), cada una con su profesional, fecha, hora y lugar.

**El botón «Cancelar cita»**
- **Color:** es exactamente `#e11d48`, con texto blanco que se lee bien. Se oscurece un poco al pasar el ratón y al pulsarlo.
- **Esquinas:** tienen 16 px de redondeo, frente a los 8 px de los demás botones.
- **Al pulsarlo:** la cita se marca como «Cita cancelada» y el botón pasa a ser «Deshacer», por si alguien lo pulsa sin querer. No pide confirmación antes.

**Para verla:** ejecuta `npm run dev`, abre la dirección que aparece y elige «citas» en el menú, o añade `#/citas` al final de la dirección.

**Ten en cuenta**
- Las citas son de ejemplo: al recargar la página, vuelven a su estado inicial.
- El design system ya tiene un botón de peligro, con un rojo más oscuro (`red-700`). He aplicado tu rojo y tus esquinas solo en esta pantalla, así que ahora conviven dos botones rojos distintos. Si quieres este estilo para todas las acciones de peligro, lo mejor sería cambiarlo en el componente `Button`.

No he subido nada: el cambio está sin guardar en git, en la rama `antes`. Si te convence, creo una rama y abro la PR.
