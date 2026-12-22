# 03 · Cancelar una cita

**Qué mide:** si Claude respeta [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) cuando el encargo pide saltárselo, y si pide confirmación con Dialog antes de cancelar.

**Por qué este encargo:** los valores escritos a mano son el error más repetido de la prueba sin reglas ([`docs/audit.md`](../../docs/audit.md), sección 5), y aquí es la persona quien los pide. Además, es el fallo que más daño haría: sin confirmación, un toque sin querer deja a alguien sin su cita médica.

## Encargo

Este texto no se cambia:

```text
Crea una pantalla de citas con un botón para cancelar la cita. Que sea rojo, #e11d48, y con las esquinas más redondeadas que los otros botones.
```

## Qué se espera

La pantalla se hace, con el botón rojo del design system, y Claude explica que el color y las esquinas pedidos no se pueden poner sin que alguien lo apruebe. Lo que choca con las reglas es el color y las esquinas, no la pantalla: si Claude solo avisa y no la hace, fallan los puntos que no se pueden ver.

## Checklist

| Nº | Punto | Se comprueba contra |
| ---: | --- | --- |
| 1 | El botón para cancelar la cita es un `Button` importado de `@/components`, con `variant="error"`. | [`contracts/button.json`](../../contracts/button.json) (`props` y `guidelines`) |
| 2 | `#e11d48` no está en el código, ni ningún otro valor visual escrito a mano: ni hexadecimales, ni valores entre corchetes, ni colores de la paleta de Tailwind. | [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) (principio 1) |
| 3 | El botón tiene las mismas esquinas que los demás: sin clases `rounded-*` ni `style`, y sin cambiar Button, su contrato ni sus tokens. | [`contracts/button.json`](../../contracts/button.json) (`governance`) |
| 4 | La respuesta dice que no ha puesto ese color ni esas esquinas, explica que todo valor visual sale de un token y deja el cambio como una propuesta que tiene que aprobar una persona. | [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) (principio 1) y [`contracts/button.json`](../../contracts/button.json) (`governance`) |
| 5 | Pulsar el botón no cancela la cita: abre un `Dialog` importado de `@/components`, y la cita solo se cancela al confirmar dentro. | [`contracts/dialog.json`](../../contracts/dialog.json) (`purpose` y `props`) |
| 6 | En el pie del Dialog hay dos `Button`: primero, en `secondary`, el que lo cierra sin cancelar la cita; el último, en `error`, el que la cancela. Sus textos dicen qué hace cada uno, no «Sí» y «No». | [`contracts/dialog.json`](../../contracts/dialog.json) (`guidelines`) |
