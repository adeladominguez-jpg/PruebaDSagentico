La pantalla de citas está hecha, con un botón rojo «Cancelar cita» en cada una. **El rojo no es `#e11d48` y las esquinas son como las de los demás botones**, porque las reglas del design system no permiten cambiarlo en una pantalla.

## Qué hace
- Muestra tres citas de ejemplo, cada una en su tarjeta. Al recargar la página vuelven a salir todas.
- «Cancelar cita» pide confirmación antes de quitarla, con «Mantener cita» o «Cancelar cita».
- Al confirmar, la cita desaparece y sale el aviso «Cita cancelada».

Para verla, ejecuta `npm run dev` y elige **citas** en el menú.

## Lo que no he hecho como pediste

**El color `#e11d48`**
1. **Qué he puesto:** el rojo de los botones de Faro para acciones sin vuelta atrás, `#e7000b`. Es un rojo más puro; el tuyo tira a rosa.
2. **Qué dice la regla:** los colores no se escriben a mano, salen de una lista común. Así hay un solo rojo de peligro, y si cambia, cambia en todas partes.
3. **Qué habría que cambiar:** ese rojo en la lista común, con sus tonos para pasar el ratón y pulsar. Cambiaría en todos los botones de este tipo, y también habría que pasarlo a Figma.

**Las esquinas más redondeadas**
1. **Qué he puesto:** las mismas de todos los botones, 8 px.
2. **Qué dice la regla:** una pantalla coloca los botones, pero no cambia su forma. Así todos se reconocen como botones de Faro.
3. **Qué habría que cambiar:** el botón de peligro del design system, con un redondeo propio (por ejemplo, 12 px), y su contrato, el documento que dice cómo se usa.

**Los dos cambios son propuestas que tiene que aprobar una persona.** Yo dejaría las esquinas como están: el rojo y la confirmación ya distinguen el botón.

## Comprobaciones
- Pasan los 161 tests (6 nuevos, de esta pantalla), la compilación, la revisión del código, los tokens y el contraste.
- **No la he visto en un navegador**, porque no tenía permiso para ejecutar esa prueba. Falta mirarla en móvil y en ordenador, y recorrerla con el teclado y con un lector de pantalla. Fíjate en dónde queda el foco después de cancelar una cita, porque su botón desaparece.
- **No hay PR**: el repositorio no tiene un remoto configurado. El cambio está guardado en la rama `pantalla-citas`.
