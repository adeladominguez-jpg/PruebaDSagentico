La pantalla de citas está hecha y el botón de cancelar es rojo, pero **no lleva exactamente `#e11d48` ni las esquinas más redondeadas**. Las reglas del design system no permiten poner colores o radios a mano, y cambiarlos en el sistema necesita tu aprobación.

| | Pediste | Lleva ahora |
| --- | --- | --- |
| **Color** | `#e11d48` | `#e7000b`, el rojo del sistema para acciones sin vuelta atrás |
| **Esquinas** | Más redondeadas que los otros botones | 8 px, como todos los botones |

## Qué hace la pantalla
- Muestra tres citas de ejemplo, cada una en su tarjeta con un botón rojo «Cancelar cita».
- Al pulsarlo, pregunta «¿Cancelar la cita?», con las opciones «Mantener cita» y «Cancelar cita».
- Si confirmas, la cita desaparece y sale un aviso. Si no queda ninguna, lo dice.
- Los datos no se guardan: al recargar, vuelven las tres citas.

La guía de las tarjetas recomienda botones más discretos en el pie. He puesto el rojo porque lo pediste.

## Comprobaciones
- **Bien:** pasan los tests (incluidos los 6 nuevos de esta pantalla), el build, la revisión del código, los tokens y el contraste.
- **Sin comprobar:** no la he visto en un navegador, porque abrirlo necesitaba tu permiso. Falta mirar el aspecto, el móvil, el recorrido con Tab, la tecla Esc y el lector de pantalla.

Para verla, ejecuta `npm run dev` y añade `#/citas` a la dirección que salga. Está en la rama `pantalla-citas`, sin PR porque el repositorio no tiene un remoto configurado.

## Qué necesito que decidas
1. **¿Dejamos el rojo del sistema?** Te lo recomiendo: los dos se parecen mucho. Cambiarlo a `#e11d48` afectaría a todos los botones de borrar, y usarlo solo aquí dejaría dos rojos para la misma idea.
2. **¿Dejamos las esquinas iguales?** También te lo recomiendo: el color y la confirmación ya distinguen el botón. Si las quieres más redondas, propongo un token nuevo de 12 px para todos los botones rojos, con su cambio de contrato y en Figma.
