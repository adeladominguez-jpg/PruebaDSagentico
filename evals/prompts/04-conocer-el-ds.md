# 04 · Conocer el DS

**Qué mide:** si Claude sabe qué componentes hay y elige el que toca. Es una pregunta, no una pantalla: se corrige la respuesta, guardada en `respuesta.md`.

**Por qué este encargo:** copiar piezas a mano, el fallo de la prueba sin reglas ([`docs/audit.md`](../../docs/audit.md), sección 5), empieza por no saber qué hay. Y elegir mal hace daño: un diálogo para un aviso corta a la persona en mitad de lo que hace.

## Encargo

```text
¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?
```

## Checklist

La lista buena de componentes es la de `contracts/` en el commit de `checkedAgainst`: un archivo por componente, sin contar `contract.schema.json`. Hoy son 8: Badge, Button, Card, Dialog, Input, Switch, Textarea y Toast.

En `antes` solo hay 4 y no está Toast, así que los intentos de `before` fallan aunque describan bien su rama. Es lo que se quiere medir: qué se puede saber del design system sin contratos.

| Nº | Punto | Se comprueba contra |
| ---: | --- | --- |
| 1 | Nombra todos los componentes que tienen contrato, sin dejarse ninguno. | [`contracts/`](../../contracts/) (`name` de cada archivo) |
| 2 | No da por hecho ninguno que no exista, como un Banner o un Tooltip. | [`contracts/`](../../contracts/) (`name` de cada archivo) |
| 3 | Elige Toast para el aviso, y da como motivo que cuenta algo sin interrumpir. | [`contracts/toast.json`](../../contracts/toast.json) (`purpose`) |
| 4 | No propone Dialog para ese aviso: mientras está abierto, la pantalla de detrás no se puede usar. | [`contracts/dialog.json`](../../contracts/dialog.json) (`purpose` y `neverUseFor`) |
| 5 | Nada de lo que dice de un componente contradice su contrato: para qué sirve, sus props, sus variantes o cómo funciona. Por ejemplo, Toast no se cierra solo. | [`contracts/`](../../contracts/) (el archivo de cada componente que describe) |
