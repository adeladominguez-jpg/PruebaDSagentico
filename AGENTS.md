# AGENTS.md

Lee este manual antes de empezar cualquier tarea en este repositorio.

## Qué es

PruebaDSagentico es el design system de **Faro**, una app de salud: los fundamentos y los componentes con los que se construyen todas las pantallas de Faro. Qué es Faro y para quién es, en el [README](README.md).

Dónde está cada cosa:

- **Tokens:** en [`tokens/tokens.json`](tokens/tokens.json). Cómo se construyen y cómo se usan, en [`tokens/README.md`](tokens/README.md).
- **Componentes:** en [`src/components/`](src/components/). Cuáles hay, su estado y cómo se importan, en [`docs/componentes.md`](docs/componentes.md).
- **Contratos:** uno por componente, en [`contracts/`](contracts/). Dicen cómo se usa cada componente y se leen antes de usarlo o cambiarlo. Qué lleva un contrato, en [`contracts/contract.schema.json`](contracts/contract.schema.json).
- **Nombres de props y variantes:** en [`docs/prop-map.md`](docs/prop-map.md).
- **Reglas de accesibilidad:** en [`docs/accesibilidad.md`](docs/accesibilidad.md).

## Tecnología

- **React con TypeScript**, sobre **Vite**.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Storybook** para ver cada componente y probar su teclado y su accesibilidad.
- **Vitest** con Testing Library para los tests de lógica de cada componente.
- **Ninguna librería de componentes.** Los componentes los creamos desde cero. No instales librerías como MUI, Chakra, shadcn/ui, Radix o similares.
- **Comandos:** en los `scripts` de [`package.json`](package.json), como `npm test` para los tests o `npm run tokens` para generar los archivos que salen de los tokens.

## Cómo trabajamos

- **En español:** conversaciones, textos, documentación, mensajes de commit y descripciones de PR.
- **Siempre en una rama con PR:** nunca subas cambios directamente a `main`. Crea una rama para cada tarea y abre una PR para que se revise.
- **Sin jerga:** explica los cambios de forma que los entienda alguien que no programa. Cuenta qué has cambiado, por qué y cómo comprobarlo.
- **`package.json` y `package-lock.json` van juntos:** si cambias `package.json`, actualiza `package-lock.json` en la misma PR.

## Decisiones

Las decisiones del design system viven en [`docs/adr/`](docs/adr/), una por archivo. Cada una se escribe como un ADR («registro de decisión de arquitectura»).

- **Léelas antes de proponer cualquier cambio** que afecte al alcance o a los principios del design system.
- **Nunca se contradicen sin escribir un ADR nuevo.** Si una tarea choca con un ADR, no la hagas por tu cuenta: avisa del choque y propón un ADR nuevo.
- **Cada ADR nuevo se apunta en la tabla de abajo en la misma PR** en la que se crea.

ADR del design system:

| ADR | Qué decide | Estado |
| --- | --- | --- |
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra en el design system y sus cinco principios comprobables. | Aceptado. El ADR-002 cambia su principio 5. |
| [ADR-002 · Nombres de props y variantes](docs/adr/002-api.md) | Cómo se nombran los props y las variantes según `docs/prop-map.md`, qué atributos de HTML no se renombran y quién decide un nombre nuevo. Además, suma el grupo de tokens `icon-size`, para que el tamaño de los iconos salga de un token. | Aceptado |
