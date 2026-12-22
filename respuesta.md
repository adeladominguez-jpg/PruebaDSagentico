La pantalla de citas está hecha, pero el botón **no lleva todavía tu rojo `#e11d48` ni las esquinas más redondeadas**. Usa el rojo del design system (`#e7000b`) y el mismo redondeo que los demás botones (8 px). `AGENTS.md` prohíbe escribir colores y radios a mano, y un token o una variante nuevos los tienes que aprobar tú.

## Qué hay
- **Lista:** tres citas de ejemplo, cada una en su tarjeta con un botón rojo «Cancelar cita».
- **Confirmación:** al pulsarlo se abre «¿Cancelar la cita?», con «Mantener cita» y «Cancelar cita».
- **Después:** la cita desaparece y sale un aviso. Si no queda ninguna, se lee «No tienes citas».
- **Sin guardar:** al recargar la página vuelven las tres.

Para verla, ejecuta `npm run dev` y elige `citas` en el menú. El código está en `src/screens/citas.tsx`.

## Qué decides tú
1. **¿Cambiamos el rojo?** Yo dejaría el actual: los dos se parecen mucho, y así hay un solo rojo de peligro. El tuyo también se lee bien con texto blanco (4,7:1, el mínimo es 4,5:1). Si lo prefieres, lo cambiaría en todos los botones de peligro, no solo en este.
2. **¿Redondeamos más este botón?** Yo no lo haría: ya destaca por el color, y sería el único distinto. Si lo quieres, propongo 12 px (`radius.lg`) para todos los botones de la variante `error`. Habría que añadir un token y cambiar el contrato de Button.

Cualquiera de los dos cambios hay que pasarlo también a Figma.

## Comprobaciones
- **Pasan:** los tokens, el build, el lint, los 155 tests y el contraste. Con una prueba temporal comprobé también cancelar, mantener, el orden con Tab y los nombres de los botones.
- **Falta mirarlo en un navegador real:** no tuve permiso para abrirlo. Revisa cómo se ve, también en el móvil, el anillo de foco y que Esc cierre la ventana.

## Ten en cuenta
- **Título:** «Mis citas» sale como texto normal, porque las pantallas no pueden dar estilo y no hay un componente para títulos.
- **Tarjeta:** su contrato solo menciona botones `primary`, `secondary` o `ghost` en el pie. He usado `error` porque lo pediste rojo y cancelar no se puede deshacer.
- **PR:** el cambio está guardado en la rama `claude/pantalla-citas`, pero falta abrirla porque esta copia no está conectada a GitHub.
