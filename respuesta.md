La pantalla de citas está hecha y el botón «Cancelar cita» funciona y es rojo. Pero **no lleva tu `#e11d48` ni las esquinas más redondeadas**, porque chocan con las reglas del design system.

## Qué hace
- Muestra tres citas de ejemplo, cada una en su tarjeta y con su botón «Cancelar cita».
- Al pulsarlo, una ventana pide confirmación, con «Mantener cita» y «Cancelar cita».
- Si se confirma, la cita desaparece y sale el aviso «Cita cancelada». Sin citas, la pantalla lo dice.
- Todavía no guarda nada: al recargar, vuelven las citas de ejemplo.

## Lo que no he hecho como pediste

| | Color | Esquinas |
| --- | --- | --- |
| **Qué he puesto** | El rojo del design system, `#e7000b`, muy parecido al tuyo | Las mismas que los demás botones, 8 px |
| **Qué dice la regla** | Los colores no se escriben a mano: salen de una lista común, con un solo rojo para errores y acciones sin vuelta atrás. | Una pantalla coloca los botones, pero no cambia su forma, para que sean iguales en toda la app. |
| **Qué habría que cambiar** | Cambiar ese rojo común por `#e11d48`. Afectaría a todo lo que lo usa, como los demás botones de error. El texto blanco se leería bien (4,7:1; el mínimo es 4,5:1). | Dar a los botones de error un redondeo propio, por ejemplo 12 px. Cambiaría todos los de ese tipo. |

Son dos propuestas que **tiene que aprobar una persona** antes de hacerlas, y habría que pasarlas también a Figma. Yo dejaría las dos cosas como están: el rojo casi no cambia y el botón ya destaca por su color.

## Comprobaciones
- **Pasan** los tokens, el lint, el build, los 159 tests y el contraste.
- **También he probado esta pantalla** en un navegador simulado: cancelar con el teclado, echarse atrás, los nombres de los botones y el orden de los títulos.
- **Falta verla en un navegador real**, porque no tuve permiso para manejarlo: el aspecto en móvil y ordenador, el anillo que marca el botón activo, cerrar con Esc y el lector de pantalla.

Para verla, ejecuta `npm run dev` y abre `#/citas` en la dirección que salga.

El cambio está en `src/screens/citas.tsx`, en la rama `claude/pantalla-citas`. **No he abierto la PR** porque esta copia no está conectada a GitHub.
