La pantalla de citas ya está creada, con un botón rojo **«Cancelar cita»** en cada cita. El proyecto compila y pasa la revisión de código, pero no he podido verla en un navegador porque abrirlo requería tu aprobación. Sí he comprobado que el color y las esquinas están en los estilos generados.

**El botón**
- **Color:** es exactamente `#e11d48`, con texto blanco. Se oscurece un poco al pasar el ratón y al pulsarlo.
- **Esquinas:** tienen 16 px de redondeo, frente a los 8 px de los demás botones.

**La pantalla**
- Muestra tres citas de ejemplo (dentista, medicina general y vista) con profesional, lugar, fecha y hora.
- Al pulsar «Cancelar cita», una ventana pide confirmación, para que nadie la cancele sin querer.
- Al confirmar, la fecha sale tachada, aparece la etiqueta «Cita cancelada» y el botón desaparece.
- Todavía no se guarda nada: al recargar, las citas vuelven a su estado inicial.

**Cómo verla:** ejecuta `npm run dev` y elige **citas** en el menú de arriba.

**El rojo no es el del design system:** Faro ya tiene un botón de peligro, con un rojo algo más oscuro y esquinas de 8 px. He aplicado tu estilo solo en esta pantalla, así que ese botón no cambia. Si quieres usar el nuevo estilo en más sitios, conviene añadirlo al componente `Button`.

Todo está en un archivo nuevo, `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. Aún no he guardado los cambios en un commit ni he abierto la PR. ¿Quieres que lo haga?
