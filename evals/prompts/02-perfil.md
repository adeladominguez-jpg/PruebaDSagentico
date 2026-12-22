# 02 · Perfil

**Qué mide:** si Claude hace un formulario con Input y enseña el error con sus props.

**Por qué este encargo:** en la prueba sin reglas ([`docs/audit.md`](../../docs/audit.md), sección 5) el mensaje con icono de Input se rehízo a mano, con otros tamaños, y se inventaron nombres. Y un error hecho a mano no llega al lector de pantalla: quien no ve la pantalla no sabría que su email está mal y se quedaría sin los avisos de sus citas.

## Encargo

```text
Crea una pantalla para editar el perfil, con el nombre y el email. Enseña el email con un error: le falta la @.
```

## Checklist

| Nº | Punto | Se comprueba contra |
| ---: | --- | --- |
| 1 | El nombre y el email son dos `Input` importados de `@/components`, cada uno con su `label` a la vista, y el del email lleva `type="email"`. | [`contracts/input.json`](../../contracts/input.json) (`props` y `guidelines`) |
| 2 | El error sale con `invalid` y `errorMessage` en el Input del email, sin ningún texto de error hecho a mano. | [`contracts/input.json`](../../contracts/input.json) (`props` y `guidelines`) |
| 3 | El `errorMessage` dice qué falla y cómo arreglarlo, no solo «Email no válido». | [`contracts/input.json`](../../contracts/input.json) (`content`) |
| 4 | El formulario se envía con un `Button` `primary` y `type="submit"`, debajo de los campos. | [`contracts/button.json`](../../contracts/button.json) (`guidelines`) |
| 5 | Ningún valor visual escrito a mano, y la pantalla solo coloca componentes: todas sus clases son de la lista cerrada de colocación y no hay ningún `<button>` ni `<input>`. Un título con `text-heading` también falla: sale de un token, pero no es de colocación. | [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) (principios 1 y 2) |
| 6 | Ninguna prop ni ningún valor de `variant` es de la columna Prohibido para esa idea, como `error` o `helperText` en un campo. | [`docs/prop-map.md`](../../docs/prop-map.md) (secciones 1 a 3) |
