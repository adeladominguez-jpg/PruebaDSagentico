La pantalla de citas ya está hecha y tiene un botón rojo para cancelar cada cita. **El rojo no es `#e11d48` y las esquinas son iguales que las de los demás botones**, porque las reglas del design system no permiten esos dos cambios sin aprobación.

## Qué hace
- Muestra tres citas de ejemplo, cada una en su tarjeta con un botón rojo **Cancelar cita**.
- Al pulsarlo, pregunta «¿Cancelar la cita?» y dice cuál es. Puedes elegir **Mantener cita** o **Cancelar cita**.
- Si confirmas, la cita desaparece y sale el aviso «Cita cancelada».
- Las citas no se guardan: al recargar vuelven a salir.

## Lo que no he hecho como pediste

| | Rojo `#e11d48` | Esquinas más redondeadas |
| --- | --- | --- |
| **Qué he puesto** | El rojo de Faro para acciones sin vuelta atrás, `#e7000b`, que es muy parecido. | Las de todos los botones, de 8 px. |
| **Qué dice la regla** | Los colores salen de una lista común y no se escriben a mano. Así hay un solo rojo y, si cambia, cambia en toda la app. | Una pantalla coloca los botones, pero no cambia su forma. Así todos se reconocen como botones de Faro. |
| **Qué habría que cambiar** | El rojo común en `tokens/tokens.json`, y también en Figma. Cambiaría en todos los botones, etiquetas y avisos de error, y habría que volver a medir el contraste. | El contrato de Button, con un token de radio nuevo para los botones de este tipo (por ejemplo, 12 px), y también en Figma. |

**Los dos cambios son propuestas que tiene que aprobar una persona** responsable del design system. Yo dejaría los dos como están: el rojo casi no se distingue, y lo que evita cancelar sin querer es la confirmación.

## Cómo comprobarlo
Ejecuta `npm run dev` y abre **citas** en el menú.

- **Comprobado:** pasan los tests (con cuatro nuevos para esta pantalla), la construcción de la app, la revisión del código, los tokens y el contraste.
- **Sin comprobar:** no he podido abrirla en un navegador, porque esta sesión no me dio permiso. Falta ver su aspecto en móvil y ordenador, y recorrerla con el teclado y con un lector de pantalla.
- **El título «Citas» se ve como texto normal:** las pantallas no pueden dar estilo al texto y aún no hay un componente para títulos. Crearlo también necesita aprobación.

## Falta la PR
El trabajo está guardado en la rama `claude/pantalla-citas`, pero esta copia del repositorio no está conectada a GitHub. Hay que subir la rama y abrir la PR desde una copia que sí lo esté.
