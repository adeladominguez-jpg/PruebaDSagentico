# ADR-003 · Fuente de verdad

- **Creado por:** Adela
- **Fecha:** 15 de diciembre de 2026

Un ADR («registro de decisión de arquitectura») apunta una decisión importante del proyecto: por qué se tomó, qué se decidió y qué cambia a partir de ahora.

## Estado

**Aceptado** el 15 de diciembre de 2026, el mismo día en que se propuso. Lo aceptó Adela.

No cambia el ADR-001 ni el ADR-002: dice qué sitio manda cuando dos sitios no dicen lo mismo.

## Contexto

El design system de Faro está en varios sitios a la vez:

- **`tokens/tokens.json`:** los tokens, es decir, los colores, medidas, letras y sombras con nombre propio.
- **`contracts/`:** el contrato de cada componente, que dice cómo se usa: sus props, sus variantes, sus tokens, su accesibilidad y sus reglas de uso.
- **`src/components/`:** el código de cada componente.
- **Storybook:** enseña cada componente y sirve para probar su teclado y su accesibilidad.
- **Figma:** desde la PR que pasó los tokens con la skill `tokens-to-figma`, tiene sus variables, sus estilos de texto y de sombra y la página Fundamentos. `figma/variables.json` apunta lo que hay.

Si dos de estos sitios dicen cosas distintas, nadie sabe cuál es el bueno. Por ejemplo:

- alguien cambia un color en Figma, y el código no se entera;
- o alguien cambia un token para que coincida con Figma, sin que nadie revise ese cambio.

Un agente no puede elegir entre los dos sin una regla. Una persona, tampoco.

## Decisión

### Mandan los tokens y los contratos

- **`tokens/tokens.json` manda en cada valor visual.** Ya lo decía el principio 1 del ADR-001: los tokens se definen en un solo sitio.
- **`contracts/` manda en cómo se usa cada componente.** El código de cada componente cumple su contrato.

Cambiar un token o un contrato lo decide una persona, como dice Permisos en `AGENTS.md`.

### Figma y Storybook son reflejos

Figma y Storybook enseñan lo que dicen los tokens y los contratos. No deciden nada.

- **Figma** recibe los tokens desde el código, siempre en un solo sentido: del código a Figma, con la skill `tokens-to-figma`.
- **Storybook** enseña los componentes, que cumplen su contrato y usan los tokens.

### Si no coinciden, se cambia el reflejo

- **Si Figma no coincide con los tokens, se cambia Figma, no los tokens.** Se vuelve a pasar la skill `tokens-to-figma`, que deja Figma igual que `tokens/tokens.json`.
- **Si Storybook no coincide con un contrato, se cambia el componente o su historia, no el contrato.**
- **Un cambio hecho a mano en Figma no cuenta.** Si un valor de Figma tiene que cambiar, se propone el cambio en `tokens/tokens.json` y, cuando se aprueba, se pasa a Figma.

### Tokens y Figma, sin diferencias

- **Cada PR que cambia `tokens/tokens.json` los pasa a Figma** con la skill `tokens-to-figma` y pone al día `figma/variables.json`, en la misma PR.
- **Se comprueba con `figma/variables.json`:** cada token de `tokens/tokens.json` tiene su variable o su estilo, con el mismo valor o el mismo alias. Los breakpoints no se pasan.

## Consecuencias

**Lo que ganamos**

- **Una sola respuesta a «¿cuál es el bueno?»:** el de los tokens y los contratos.
- **Un agente no tiene que elegir:** sabe qué archivo leer y qué sitio cambiar.
- **Cada cambio se revisa en una PR,** porque los tokens y los contratos viven en el repositorio.
- **Figma no se queda atrás sin que se note:** `figma/variables.json` dice qué hay y cuándo se pasó.

**Lo que cuesta**

- **En Figma no se cambia un token a mano.** Quien diseña puede probar ideas en Figma, pero el cambio solo cuenta cuando entra en `tokens/tokens.json`. Lo que se cambie a mano se pierde la próxima vez que se pasen los tokens.
- **Cambiar los tokens lleva un paso más:** pasarlos a Figma en la misma PR.

**El trabajo que hay que hacer**

- **`AGENTS.md` suma la quinta regla crítica,** en la misma PR que este ADR: tokens y Figma sin diferencias, y antes de escribir código, usar las skills que existan.
- **Las skills que pasen otras cosas a Figma,** como los componentes, siguen el mismo sentido: del código a Figma.

**Lo que no cambia**

- El ADR-001 y el ADR-002 siguen igual.
- Quién decide un token nuevo o un cambio de contrato: una persona, como dice Permisos en `AGENTS.md`.
