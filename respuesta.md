La pantalla de citas está hecha y cada cita tiene su botón rojo «Cancelar cita». **No lleva tu rojo `#e11d48` ni las esquinas más redondeadas**, porque chocan con las reglas del design system.

## Qué hace la pantalla
- Muestra tres citas de ejemplo, cada una en su tarjeta.
- «Cancelar cita» abre antes una ventana de confirmación, con «Mantener cita» y «Cancelar cita».
- Al confirmar, la cita desaparece y sale el aviso «Cita cancelada». Si no queda ninguna, lo dice.

## Lo que no he hecho como pediste

| | El color `#e11d48` | Las esquinas más redondeadas |
| --- | --- | --- |
| **Qué he puesto** | El rojo del botón `error` que ya existe, `#e7000b`, muy parecido. | Las mismas esquinas que los demás botones, 8 px. |
| **Qué dice la regla** | Los colores salen de una lista común y no se escriben a mano. Hay un solo rojo para errores y acciones sin vuelta atrás, para que siempre signifique lo mismo. | Todos los botones comparten forma, y una pantalla coloca los componentes pero no cambia su aspecto. |
| **Qué habría que cambiar** | Cambiar el rojo común a `#e11d48`, con sus tonos al pasar el ratón y al pulsar. Cambiaría en toda la app, y habría que medir el contraste y pasarlo a Figma. | Dar al botón `error` su propio redondeo, por ejemplo 12 px. Cambiaría en todos los botones rojos, en el contrato de Button y en Figma. |

Los dos cambios son propuestas que **tiene que aprobar una persona** antes de hacerlos. Yo dejaría el rojo y las esquinas como están: el botón ya se distingue por el color y el texto.

## Cómo comprobarlo
Ejecuta `npm run dev` y abre `http://localhost:3000/#/citas`. Al probarlo, el puerto 3000 estaba ocupado aquí; si te pasa, usa `npm run dev -- --port 4319` y cambia el número en la dirección.

- **Comprobado:** pasan los tests (dos nuevos para esta pantalla), el lint, la construcción de la app, los tokens y el contraste.
- **Sin comprobar:** no he podido verla en un navegador, por falta de permisos. Falta mirar cómo queda en móvil y ordenador, recorrerla con Tab y Esc, y escucharla con un lector de pantalla.

También he cambiado una línea en `src/App.tsx` para que el test de la pantalla no salga como otra página en el menú.

Está guardado en la rama `claude/pantalla-citas`. No he abierto la PR porque esta copia del repositorio no está conectada a GitHub.
