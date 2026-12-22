La pantalla de citas está hecha, con un botón rojo «Cancelar cita» en cada cita. **No lleva ni tu rojo exacto ni las esquinas más redondeadas**, porque chocan con las reglas del design system.

## Lo que cambia respecto a lo que pediste

| Pediste | Lleva ahora | Por qué |
| --- | --- | --- |
| Rojo `#e11d48` | El rojo de Faro para acciones sin vuelta atrás, `#e7000b` | Los colores no se escriben a mano. Sería un segundo rojo para la misma idea. |
| Esquinas más redondeadas | 8 px, como los demás botones | El contrato del botón no deja cambiar el radio en una sola pantalla. |

## Cómo funciona
- Hay dos citas de ejemplo, sin datos reales. Si recargas, vuelven a salir las dos.
- «Cancelar cita» abre una ventana que pide confirmación, con los botones «Conservar cita» y «Cancelar cita».
- Al confirmar, la cita queda marcada como «Cancelada» y sale un aviso.

## Qué he comprobado
- **Pasa todo:** los 160 tests (5 nuevos, de esta pantalla), la compilación, el lint, los tokens y el contraste.
- **Falta verla en un navegador:** no tenía permiso para abrir la app. Queda por revisar el aspecto, el ancho de móvil, el recorrido con el teclado y el lector de pantalla. Para verla, ejecuta `npm run dev` y abre `#/citas`.
- **El título «Mis citas» se ve como texto normal:** las pantallas no pueden dar estilo a los textos y aún no hay un componente para títulos.

Los cambios están guardados en la rama `pantalla-citas`. No he abierto la PR porque el repositorio no tiene un remoto configurado.

## Qué tienes que decidir
1. **¿Quieres `#e11d48`?** Habría que cambiar el rojo de peligro en los tokens, y cambiaría en todo Faro: botones, errores y avisos.
2. **¿Quieres esquinas más redondeadas?** Se podría subir el radio de todos los botones a 12 px. Hacerlo solo en los rojos pide un token nuevo y cambiar el contrato.

Yo dejaría las dos cosas como están: el botón ya destaca por ser rojo, y así todos los botones siguen siendo iguales. Si prefieres alguno de los cambios, dímelo y preparo la propuesta.
