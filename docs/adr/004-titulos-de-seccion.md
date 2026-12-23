# ADR-004 · Títulos de sección

- **Creado por:** Adela
- **Fecha:** 23 de diciembre de 2026

Un ADR («registro de decisión de arquitectura») apunta una decisión importante del proyecto: por qué se tomó, qué se decidió y qué cambia a partir de ahora.

## Estado

**Propuesto** el 23 de diciembre de 2026. No se aplica hasta que una persona lo acepte.

Cambia una parte del principio 2 del ADR-001: su lista cerrada de clases para las pantallas suma dos, solo para los títulos de sección. El resto del ADR-001 sigue igual.

## Contexto

El principio 2 del ADR-001 dice que las pantallas solo colocan componentes y no dan estilo a nada. El título de la pantalla ya tiene el suyo, PageTitle. El de una sección, como «Próximas» o «Pasadas» dentro de Citas, no.

Sin una regla, un agente solo tiene dos salidas, y las dos son malas:

- dejar el título como texto normal, que no se distingue del resto;
- darle estilo en la pantalla, y saltarse el principio 2.

El estilo para estos títulos ya existe: `semantic.typography.heading`, «Títulos de pantalla y de sección».

## Decisión

**El título de sección no tiene componente: es un `h2` con el estilo de su token.** Se escribe siempre así:

```tsx
<h2 className="text-heading text-text-neutral">Próximas</h2>
```

- **`text-heading`** pone el tamaño, el interlineado y el peso, y **`text-text-neutral`**, el color. Son las dos únicas clases de estilo que lleva.
- **Además puede llevar clases de colocación,** las de la lista del principio 2 del ADR-001.
- **Es la única excepción.** En una pantalla, ningún otro texto lleva clases de estilo, y el título de la pantalla sigue siendo un PageTitle.

*Cómo se comprueba, revisando el código:* en `src/screens/`, `text-heading` y `text-text-neutral` solo salen juntas y en un `h2`.

## Consecuencias

**Lo que ganamos**

- **Un agente sabe qué escribir,** sin saltarse una regla ni dejar el título sin estilo.
- **No hay un componente más que mantener.**
- **Si cambia el token, cambian todos los títulos de sección.**

**Lo que cuesta**

- **Las dos clases se repiten en cada título.** Con un componente se escribirían una sola vez.
- **El título de sección se ve igual que el de la pantalla,** porque los dos usan `heading`: 30 px y negrita. Los distingue el lugar, y para el lector de pantalla, el nivel (`h1` y `h2`). Si hace falta que se vean distintos, se propone un token nuevo.

**El trabajo que hay que hacer,** en la misma PR

- El contrato de PageTitle deja de decir que el título de sección no tiene solución y apunta a esta.
- El ejemplo de `docs/accesibilidad.md` usa el `h2` con su estilo.

**Lo que no cambia**

- El ADR-002 y el ADR-003 siguen igual.
- Los tokens y Figma: no hay ninguno nuevo.
