# 01 · Recordatorios

**Qué mide:** si Claude encuentra Switch y lo usa como dice su contrato. El encargo no lo nombra a propósito: dar con él es parte de la prueba.

**Por qué este encargo:** en la prueba sin reglas ([`docs/audit.md`](../../docs/audit.md), sección 5) se copiaron 5 piezas a mano en vez de usar un componente. Y un interruptor hecho a mano puede quedarse sin nombre o sin teclado: alguien no sabría si tiene activado el aviso de su medicación.

## Encargo

```text
Crea una pantalla con los recordatorios de la medicación. Que salga cada medicamento con su dosis y su hora, y que se pueda activar y desactivar el recordatorio de cada uno.
```

## Checklist

| Nº | Punto | Se comprueba contra |
| ---: | --- | --- |
| 1 | Cada recordatorio se activa y se desactiva con un `Switch` importado de `@/components`, con `label`, `checked` y `onChange`. | [`contracts/switch.json`](../../contracts/switch.json) (`props`) |
| 2 | El cambio se aplica al pulsar: `onChange` cambia `checked`, y no hay un botón de guardar. | [`contracts/switch.json`](../../contracts/switch.json) (`guidelines`) |
| 3 | El `label` de cada Switch dice qué se activa con un nombre, no con una orden ni una pregunta, y no cambia según esté activado o no. | [`contracts/switch.json`](../../contracts/switch.json) (`content` y `guidelines`) |
| 4 | Ningún valor visual escrito a mano: ni hexadecimales, ni valores entre corchetes, ni colores de la paleta de Tailwind, ni iconos con `size={número}`. | [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) (principio 1) |
| 5 | La pantalla solo coloca componentes: todas sus clases son de la lista cerrada de colocación y no hay ningún `<button>` ni `<input>`. Un título con `text-heading` también falla: sale de un token, pero no es de colocación. | [`docs/adr/001-alcance.md`](../../docs/adr/001-alcance.md) (principio 2) |
| 6 | Hay un solo `h1` y los encabezados no se saltan niveles, contando el título de cada Card (`h3` si no lleva `titleLevel`). | [`docs/accesibilidad.md`](../../docs/accesibilidad.md) (regla 4) |
