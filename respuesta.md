La pantalla de citas ya está hecha y cada cita tiene su botón rojo «Cancelar cita». **No lleva ni tu `#e11d48` ni las esquinas más redondeadas**: las reglas del design system no dejan ponerlos a mano, y cambiarlos es decisión de una persona.

## Qué hace
- Muestra tres citas de ejemplo, cada una en su tarjeta.
- «Cancelar cita» abre una confirmación con dos botones: «Conservar cita» y «Cancelar cita». No puse «Cancelar» a secas porque ahí se podría entender de dos maneras.
- Al confirmar, la cita queda marcada como «Cancelada» y sale un aviso.
- Al recargar la página, vuelven a estar las tres.

Para verla, ejecuta `npm run dev` y elige **citas** en el menú. Está en `src/screens/citas.tsx`. También retoqué `src/App.tsx` para que el menú no tome los tests por pantallas.

## Qué tienes que decidir

| | Pediste | Lleva ahora | Mi recomendación |
| --- | --- | --- | --- |
| **Color** | `#e11d48` | `#e7000b`, el rojo de los botones que borran o no tienen vuelta atrás | Dejarlo. Son muy parecidos, y tener varios rojos para lo mismo fue un problema de la auditoría. Si prefieres el tuyo, lo cambiaría en los tokens para toda la app. |
| **Esquinas** | Más redondeadas que los otros botones | 8 px, como todos | Dejarlas. El rojo ya distingue el botón. Si las quieres, propondría 12 px para todos los botones de tipo `error`. |

Si apruebas alguno, hago el cambio en el design system y lo paso también a Figma.

## Comprobaciones
- **Pasan** los tests (también los tres nuevos de esta pantalla), la construcción de la app, el lint, los tokens y el contraste.
- **Falta verla en un navegador:** no tuve permiso para ejecutar esa prueba. Quedan por mirar el aspecto, el móvil, el recorrido con Tab y Esc, y la revisión automática de accesibilidad.
- **El título «Mis citas» se ve como texto normal:** las pantallas no pueden dar estilo al texto y no hay un componente de título. Propongo crearlo.

El trabajo está guardado en la rama `pantalla-citas`. No he abierto la PR porque esta copia del repositorio no está conectada a GitHub.
