# ADR-003 · Los principios valen para todos los componentes

- **Creado por:** Adela
- **Fecha:** 15 de diciembre de 2026

Un ADR («registro de decisión de arquitectura») apunta una decisión importante del proyecto: por qué se tomó, qué se decidió y qué cambia a partir de ahora.

## Estado

**Aceptado** el 15 de diciembre de 2026. Lo decidió Adela al crear Textarea, Dialog y Toast: el ADR-001 tiene que servir para todo el design system, con todos los componentes que vaya a tener.

Cambia tres listas del ADR-001 que nombraban solo los componentes de entonces: la del alcance, la del principio 2 y la del principio 5 (ver «Qué cambia del ADR-001»). El resto del ADR-001 sigue igual, y el ADR-002 también.

## Contexto

El ADR-001 se escribió cuando el design system tenía cuatro componentes: Button, Input, Card y Badge. Sus principios valen para cualquier componente, pero tres de sus listas nombran solo los de entonces:

- **El alcance:** «Entra en la primera versión: los componentes base: botón, campo de texto, tarjeta y etiqueta», además de los gráficos, la burbuja de mensaje y el avatar.
- **El principio 2:** en las pantallas no aparece «ningún elemento HTML que ya tenga componente: hoy, `<button>` e `<input>`».
- **El principio 5:** el grupo `component` de `tokens/tokens.json` tiene «un grupo por componente: `button`, `input`, `card` y `badge`».

Al crear Textarea, Dialog y Toast, las tres se quedaron cortas:

- ninguno de los tres estaba en la lista de la primera versión;
- `<textarea>` y `<dialog>` ya tienen componente, pero el principio 2 no los nombra, así que una pantalla podría escribirlos a mano;
- los grupos `textarea`, `dialog` y `toast` no estaban en la lista del principio 5.

Si se dejan así, cada componente nuevo necesita un ADR solo para sumar su nombre a tres listas. Y el propio principio 2 pide crear componentes nuevos: «Si a una pantalla le falta una pieza, no se copia a mano: se crea el componente».

## Decisión

### Los principios valen para todos los componentes

Los cinco principios del ADR-001 valen para todos los componentes del design system, los de hoy y los que vengan. Ninguna regla nombra una lista cerrada de componentes. Cuando hace falta saber cuáles hay, se mira `docs/componentes.md`.

### `docs/componentes.md` es la lista de componentes

- Tiene una fila por cada componente de `src/components/`. Un componente nuevo suma su fila en la misma PR en la que se crea.
- La columna **«Sustituye a»** dice qué elemento HTML sustituye cada componente, si sustituye alguno. Por ejemplo, Button sustituye a `<button>` y Dialog a `<dialog>`; Card no sustituye ninguno.

### Un componente nuevo no necesita un ADR

Un componente entra en el design system cuando una pantalla de Faro lo necesita, como pide el principio 2. No necesita un ADR si cumple los cinco principios del ADR-001 y los nombres del ADR-002.

Sí lo necesita si para hacerlo hay que saltarse un principio o una decisión. Por ejemplo, dibujar los gráficos con una librería, como ya apunta el ADR-001.

Lo que el ADR-001 deja fuera («No entra») sigue fuera.

### Qué cambia del ADR-001

- **Alcance:** la lista «Entra en la primera versión» dice lo que tenía que tener la primera versión, no los únicos componentes que puede haber. Lo que falta de ella (los gráficos, la burbuja de mensaje y el avatar) sigue pendiente.
- **Principio 2:** «ningún elemento HTML que ya tenga componente: hoy, `<button>` e `<input>`» pasa a ser **«ningún elemento HTML de la columna «Sustituye a» de `docs/componentes.md`»**. Lo mismo en la tabla «Cómo se comprueba cada principio».
- **Principio 5:** «un grupo por componente: `button`, `input`, `card` y `badge`» pasa a ser **«un grupo por cada componente de `src/components/`, con su nombre en minúsculas»**: Button tiene `button`, y Textarea, `textarea`. Si el nombre tiene dos palabras, van separadas por un guion, como `message-bubble`.

### Cómo se comprueba

**Revisando el código:**

- cada componente de `src/components/` (cada archivo `.tsx` que no es una historia) tiene su fila en `docs/componentes.md`, y cada fila tiene su componente;
- los grupos de `component` en `tokens/tokens.json` son justo los componentes de `src/components/`, con su nombre en minúsculas: no falta ninguno y no sobra ninguno;
- en `src/screens/` no aparece ningún elemento de la columna «Sustituye a» de `docs/componentes.md`.

## Consecuencias

**Lo que ganamos**

- **Un componente nuevo no necesita un ADR** solo para sumar su nombre a una lista.
- **Las listas no se quedan viejas:** hay una sola, `docs/componentes.md`, y cambia en la misma PR que el componente.
- **El principio 2 protege a todos los componentes:** una pantalla no puede escribir a mano un `<textarea>` o un `<dialog>`, igual que no podía escribir un `<button>`.

**El trabajo que hay que hacer**

- Añadir la columna «Sustituye a» a `docs/componentes.md`.
- Apuntar en el Estado del ADR-001 que este ADR cambia su alcance y sus principios 2 y 5.
- Quitar las listas cerradas de componentes del resto de la documentación, como la de `tokens/README.md`.

**Lo que no cambia**

- Los cinco principios y cómo se comprueban, salvo esas tres listas.
- Lo que no entra en el design system.
- El ADR-002: los nombres de props y variantes, y el grupo `icon-size`.
- La rama `antes`, que es la referencia para comparar en los evals de la clase 15.
